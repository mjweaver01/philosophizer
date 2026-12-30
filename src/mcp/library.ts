/**
 * Library access for the MCP service.
 *
 * The app's own search reads every stored question vector (about 1 GB) for each
 * search. That's fine on a laptop and costly on a small hosted database, so
 * this keeps a side table with one bit per number instead. A search scans that
 * small table for candidates, then scores only those with the full vectors.
 *
 * The app's tables and search are left as they are.
 */

import { SQL } from 'bun';
import {
  AUTHOR_MATCH_BOOST,
  CONTENT_EMBEDDING_WEIGHT,
  QUESTION_EMBEDDING_WEIGHT,
  TITLE_MATCH_BOOST,
} from '../constants/rag';
import { getPhilosopher } from '../constants/philosophers';
import { VECTOR_SIZE, cosine, type Embedder } from './embeddings';
import { UserFacingError, retryFor } from './retry';

const BITS_TABLE = 'mcp_search_bits';

/** Candidates taken from the small table before exact scoring */
const CONTENT_CANDIDATES = 150;
const QUESTION_CANDIDATES = 300;

/** How long to keep trying while a sleeping database wakes */
const WAKE_MS = 60_000;

/** The model used for searches must reproduce stored vectors this closely */
const MIN_MODEL_MATCH = 0.98;
const MODEL_CHECK_PASSAGES = 5;

/** Longest stretch shown on either side of a passage, in characters */
const MAX_CONTEXT_LENGTH = 2000;

export interface Book {
  id: string;
  title: string;
  author: string;
  philosopher: string;
  passages: number;
}

export interface Passage {
  bookId: string;
  title: string;
  author: string;
  index: number;
  text: string;
  before: string;
  after: string;
}

export interface SearchFilter {
  philosopher?: string;
  book?: string;
}

interface PassageRow {
  source_id: string;
  chunk_index: number;
  title: string;
  author: string | null;
  content: string;
}

export class Library {
  private sql: SQL;
  private books: Book[] = [];

  constructor(
    databaseUrl: string,
    private embedder: Embedder
  ) {
    this.sql = new SQL({
      url: databaseUrl,
      max: 2,
      // Close connections soon after a search. An open one keeps a hosted
      // database from going to sleep.
      idleTimeout: 5,
      connectionTimeout: 10,
    });
  }

  /**
   * Get ready to search: check the embedding model against the stored vectors,
   * build the side table if it's missing or out of date, and load the book list.
   */
  async prepare(): Promise<void> {
    await this.checkModel();
    await this.buildSideTable();

    const rows = await this.query<{
      id: string;
      title: string;
      author: string | null;
      philosopher: string;
      passages: number;
    }>(
      `SELECT source_id AS id, MIN(title) AS title, MIN(author) AS author,
              philosopher, COUNT(*)::int AS passages
       FROM philosopher_text_chunks
       GROUP BY source_id, philosopher
       ORDER BY philosopher, title`
    );
    this.books = rows.map(row => ({ ...row, author: row.author ?? '' }));
    console.log(`Library ready: ${this.books.length} books.`);
  }

  listBooks(filter: SearchFilter = {}): Book[] {
    let books = this.books;

    if (filter.philosopher) {
      const ids = this.matchPhilosophers(filter.philosopher);
      books = books.filter(book => ids.has(book.philosopher));
    }
    if (filter.book) {
      const ids = this.matchBooks(filter.book, books);
      books = books.filter(book => ids.has(book.id));
    }
    return books;
  }

  async search(
    query: string,
    limit: number,
    filter: SearchFilter = {}
  ): Promise<Passage[]> {
    const bookIds = this.filterIds(filter);

    // Wake the database while the embedding model is still working
    const [vector] = await Promise.all([
      this.embedder.embed(query),
      this.query('SELECT 1'),
    ]);

    const rows = await this.query<PassageRow>(
      `WITH candidates AS (
         (SELECT chunk_id FROM ${BITS_TABLE}
          WHERE NOT is_question
            AND ($2 = '' OR source_id = ANY(string_to_array($2, ',')))
          ORDER BY bits <~> binary_quantize($1::vector(${VECTOR_SIZE}))::bit(${VECTOR_SIZE})
          LIMIT ${CONTENT_CANDIDATES})
         UNION
         (SELECT chunk_id FROM ${BITS_TABLE}
          WHERE is_question
            AND ($2 = '' OR source_id = ANY(string_to_array($2, ',')))
          ORDER BY bits <~> binary_quantize($1::vector(${VECTOR_SIZE}))::bit(${VECTOR_SIZE})
          LIMIT ${QUESTION_CANDIDATES})
       )
       SELECT source_id, chunk_index, title, author, content,
         ${CONTENT_EMBEDDING_WEIGHT} * (1 - (embedding <=> $1::vector(${VECTOR_SIZE})))
         + ${QUESTION_EMBEDDING_WEIGHT} * COALESCE(
             (SELECT MAX(1 - (question <=> $1::vector(${VECTOR_SIZE})))
              FROM unnest(question_embeddings) AS question), 0)
         + CASE WHEN COALESCE(author, '') <> ''
                 AND strpos(lower($3), lower(author)) > 0
                THEN ${AUTHOR_MATCH_BOOST} ELSE 0 END
         + CASE WHEN strpos(lower($3), lower(title)) > 0
                THEN ${TITLE_MATCH_BOOST} ELSE 0 END AS score
       FROM philosopher_text_chunks
       WHERE id IN (SELECT chunk_id FROM candidates)
       ORDER BY score DESC
       LIMIT $4`,
      [JSON.stringify(vector), bookIds, query, limit * 3]
    );

    const chosen = dropNeighbours(rows).slice(0, limit);
    return this.addContext(chosen);
  }

  /**
   * Find passages that hold these words in this order. Case, punctuation and
   * line breaks don't matter, so this can check a quotation.
   */
  async searchWords(
    phrase: string,
    limit: number,
    filter: SearchFilter = {}
  ): Promise<{ total: number; passages: Passage[] }> {
    const words = phrase.match(/[\p{L}\p{N}]+/gu) ?? [];
    if (words.length < 2) {
      throw new UserFacingError('Give at least two words to match exactly.');
    }

    const rows = await this.query<PassageRow & { total: number }>(
      `SELECT source_id, chunk_index, title, author, content,
              COUNT(*) OVER ()::int AS total
       FROM philosopher_text_chunks
       WHERE content ~* $1
         AND ($2 = '' OR source_id = ANY(string_to_array($2, ',')))
       ORDER BY source_id, chunk_index
       LIMIT $3`,
      [`\\m${words.join('[^[:alnum:]]+')}\\M`, this.filterIds(filter), limit]
    );
    return {
      total: rows[0]?.total ?? 0,
      passages: await this.addContext(rows),
    };
  }

  /** The books a filter leaves, joined with commas, or '' for all of them */
  private filterIds(filter: SearchFilter): string {
    if (!filter.philosopher && !filter.book) return '';
    return this.listBooks(filter)
      .map(book => book.id)
      .join(',');
  }

  /** Attach the text just before and after each passage */
  private async addContext(rows: PassageRow[]): Promise<Passage[]> {
    if (rows.length === 0) return [];

    const wanted = rows.flatMap(row => [
      { book: row.source_id, index: row.chunk_index - 1 },
      { book: row.source_id, index: row.chunk_index + 1 },
    ]);
    const neighbours = await this.query<{
      source_id: string;
      chunk_index: number;
      content: string;
    }>(
      `SELECT c.source_id, c.chunk_index, c.content
       FROM json_to_recordset($1::text::json) AS w(book text, index int)
       JOIN philosopher_text_chunks c
         ON c.source_id = w.book AND c.chunk_index = w.index`,
      [JSON.stringify(wanted)]
    );
    const textAt = new Map(
      neighbours.map(n => [`${n.source_id}#${n.chunk_index}`, n.content])
    );

    return rows.map(row => ({
      bookId: row.source_id,
      title: row.title,
      author: row.author ?? '',
      index: row.chunk_index,
      text: row.content,
      before: textBefore(
        textAt.get(`${row.source_id}#${row.chunk_index - 1}`) ?? '',
        row.content
      ),
      after: textAfter(
        row.content,
        textAt.get(`${row.source_id}#${row.chunk_index + 1}`) ?? ''
      ),
    }));
  }

  /**
   * Stored vectors only work with the model that made them. Embed a few stored
   * passages again and compare. The newest are used, because vectors from the
   * first books indexed are only close to what the model gives today.
   */
  private async checkModel(): Promise<void> {
    const rows = await this.query<{ content: string; embedding: string }>(
      `SELECT content, embedding::text AS embedding
       FROM philosopher_text_chunks
       ORDER BY created_at DESC LIMIT ${MODEL_CHECK_PASSAGES}`
    );
    if (rows.length === 0) throw new Error('The library is empty');

    const scores: number[] = [];
    for (const row of rows) {
      const vector = await this.embedder.embed(row.content);
      scores.push(cosine(vector, JSON.parse(row.embedding)));
    }
    const match = Math.min(...scores);
    if (match < MIN_MODEL_MATCH) {
      throw new UserFacingError(
        `The embedding model doesn't match the one the library was made with (${match.toFixed(3)}, needs ${MIN_MODEL_MATCH}). Use nomic-embed-text v1.5.`
      );
    }
    console.log(`Embedding model matches the library (${match.toFixed(4)}).`);
  }

  private async buildSideTable(): Promise<void> {
    const [current] = await this.query<{ version: string }>(
      `SELECT COUNT(*) || ' passages, newest ' || MAX(created_at) AS version
       FROM philosopher_text_chunks`
    );
    const [built] = await this.query<{ version: string | null }>(
      `SELECT obj_description(to_regclass('${BITS_TABLE}'), 'pg_class') AS version`
    );
    if (built?.version === current!.version) return;

    console.log(
      'Building the small search table. This takes a minute or two...'
    );
    const version = current!.version.replaceAll("'", '');
    await this.sql.begin(async tx => {
      await tx.unsafe(
        `SELECT pg_advisory_xact_lock(hashtext('${BITS_TABLE}'))`
      );
      await tx.unsafe(`DROP TABLE IF EXISTS ${BITS_TABLE}`);
      await tx.unsafe(
        `CREATE TABLE ${BITS_TABLE} AS
         SELECT id AS chunk_id, source_id, false AS is_question,
                binary_quantize(embedding)::bit(${VECTOR_SIZE}) AS bits
         FROM philosopher_text_chunks
         UNION ALL
         SELECT id, source_id, true,
                binary_quantize(question)::bit(${VECTOR_SIZE})
         FROM philosopher_text_chunks, unnest(question_embeddings) AS question`
      );
      await tx.unsafe(`COMMENT ON TABLE ${BITS_TABLE} IS '${version}'`);
    });
    await this.query(`ANALYZE ${BITS_TABLE}`);
    console.log('Built the small search table.');
  }

  private query<Row>(text: string, params: unknown[] = []): Promise<Row[]> {
    return retryFor(WAKE_MS, async () => {
      try {
        return (await this.sql.unsafe(text, params)) as Row[];
      } catch (error) {
        // A mistake in the query itself won't fix itself on a retry
        if (isSqlMistake(error)) {
          console.error('Database error:', error);
          throw new UserFacingError('The library search failed.');
        }
        throw error;
      }
    });
  }

  private matchPhilosophers(name: string): Set<string> {
    const ids = [...new Set(this.books.map(book => book.philosopher))];
    const found = match(name, ids, id => [id, philosopherName(id)]);
    if (found.length === 0) {
      throw new UserFacingError(
        `No philosopher called "${name}" in the library. Use list_library to see the names.`
      );
    }
    return new Set(found);
  }

  private matchBooks(name: string, books: Book[]): Set<string> {
    const found = match(name, books, book => [book.id, book.title]);
    if (found.length === 0) {
      throw new UserFacingError(
        `No book called "${name}" in the library. Use list_library to see the titles.`
      );
    }
    return new Set(found.map(book => book.id));
  }
}

export function philosopherName(id: string): string {
  return getPhilosopher(id)?.name ?? id;
}

/** Postgres codes that start with these mean the query is wrong, not the link */
function isSqlMistake(error: unknown): boolean {
  const code = (error as { errno?: unknown })?.errno;
  return typeof code === 'string' && /^(22|23|42)/.test(code);
}

/** Exact names win. Otherwise any name that holds all the words asked for */
function match<T>(name: string, items: T[], labels: (item: T) => string[]) {
  const wanted = plain(name);
  if (!wanted) return [];
  const words = wanted.split(' ');

  const exact = items.filter(item =>
    labels(item).some(l => plain(l) === wanted)
  );
  if (exact.length > 0) return exact;
  return items.filter(item =>
    labels(item).some(label => {
      const parts = plain(label).split(' ');
      return words.every(word => parts.includes(word));
    })
  );
}

/** Lower case, no accents or punctuation, so "Nāgārjuna" matches "nagarjuna" */
function plain(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** Skip a passage that a better one already shows as its surrounding text */
function dropNeighbours(rows: PassageRow[]): PassageRow[] {
  const kept: PassageRow[] = [];
  for (const row of rows) {
    const shown = kept.some(
      k =>
        k.source_id === row.source_id &&
        Math.abs(k.chunk_index - row.chunk_index) <= 1
    );
    if (!shown) kept.push(row);
  }
  return kept;
}

/**
 * Length of the text that `first` ends with and `second` starts with. Passages
 * can repeat the last paragraphs of the one before.
 */
export function overlapLength(first: string, second: string): number {
  for (let n = Math.min(first.length, second.length); n > 0; n--) {
    if (first.endsWith(second.slice(0, n))) {
      // Only a whole shared stretch counts, not a chance shared letter or word
      return n >= 20 ? n : 0;
    }
  }
  return 0;
}

export function textBefore(previous: string, passage: string): string {
  const text = previous
    .slice(0, previous.length - overlapLength(previous, passage))
    .trim();
  if (text.length <= MAX_CONTEXT_LENGTH) return text;
  const tail = text.slice(-MAX_CONTEXT_LENGTH);
  return `[...] ${tail.slice(tail.search(/\s/) + 1)}`;
}

export function textAfter(passage: string, next: string): string {
  const text = next.slice(overlapLength(passage, next)).trim();
  if (text.length <= MAX_CONTEXT_LENGTH) return text;
  const head = text.slice(0, MAX_CONTEXT_LENGTH);
  return `${head.slice(0, head.search(/\s\S*$/))} [...]`;
}
