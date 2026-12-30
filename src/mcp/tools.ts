/**
 * The tools Claude sees, and the text each one returns.
 */

import { getPhilosopher } from '../constants/philosophers';
import { philosopherName, type Library, type Passage } from './library';
import { UserFacingError } from './retry';

const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 10;
const MAX_QUERY_LENGTH = 1000;

const readOnly = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

export const TOOLS = [
  {
    name: 'search_library',
    title: 'Search the library',
    description:
      'Search the full text of a library of philosophy, theology and scripture, and get back passages with their author and title. Finds passages by meaning, so ask a full question or describe the idea. Each result has the matching passage and the text just before and after it. Quote only words that appear in the results, exactly as printed.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description:
            'What to look for: a question, an idea, or the words of a passage as far as you know them.',
          maxLength: MAX_QUERY_LENGTH,
        },
        philosopher: {
          type: 'string',
          description:
            'Only search the shelf of this philosopher, such as "Augustine". Optional.',
        },
        book: {
          type: 'string',
          description:
            'Only search this book, by title or by id from list_library. Optional.',
        },
        exact_words: {
          type: 'boolean',
          description:
            "Find passages that hold the query's words in the same order, ignoring case, punctuation and line breaks. Use it to check a quotation or find a phrase you know. Keep the query short, since translations differ. Default false.",
        },
        limit: {
          type: 'integer',
          description: `How many passages to return (default ${DEFAULT_LIMIT}, at most ${MAX_LIMIT}).`,
          minimum: 1,
          maximum: MAX_LIMIT,
        },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: readOnly,
  },
  {
    name: 'list_library',
    title: 'List philosophers and books',
    description:
      'List the philosophers in the library and the books held for each, with the ids that search_library accepts.',
    inputSchema: {
      type: 'object',
      properties: {
        philosopher: {
          type: 'string',
          description: 'Only list this philosopher. Optional.',
        },
      },
      additionalProperties: false,
    },
    annotations: readOnly,
  },
];

export async function callTool(
  library: Library,
  name: string,
  args: Record<string, unknown>
): Promise<string> {
  if (name === 'list_library') {
    return listLibrary(library, optionalText(args.philosopher, 'philosopher'));
  }
  if (name === 'search_library') {
    const query = optionalText(args.query, 'query');
    if (!query) throw new UserFacingError('Give a query to search for.');

    const limit = readLimit(args.limit);
    const filter = {
      philosopher: optionalText(args.philosopher, 'philosopher'),
      book: optionalText(args.book, 'book'),
    };

    if (args.exact_words === true) {
      const { total, passages } = await library.searchWords(
        query,
        limit,
        filter
      );
      if (total === 0) {
        return 'No passage has these exact words. Try fewer words, or search by meaning.';
      }
      return [
        `Showing ${passages.length} of ${total} passages with these words.`,
        ...passages.map(formatPassage),
      ].join('\n\n');
    }

    const passages = await library.search(query, limit, filter);
    if (passages.length === 0) return 'No passages found.';
    return passages.map(formatPassage).join('\n\n');
  }
  throw new UserFacingError(`There is no tool called "${name}".`);
}

function listLibrary(library: Library, philosopher?: string): string {
  const books = library.listBooks({ philosopher });
  const shelves = Map.groupBy(books, book => book.philosopher);

  const lines = [...shelves].map(([id, shelf]) => {
    const about = getPhilosopher(id);
    const name = philosopherName(id);
    const heading = about ? `${name} (${about.era}; ${about.tradition})` : name;
    const titles = shelf.map(book => {
      // Some texts sit on one philosopher's shelf but were written by another
      const author =
        book.author && book.author !== name ? `, by ${book.author}` : '';
      return `- ${book.title}${author} [${book.id}]`;
    });
    return [`## ${heading}`, ...titles].join('\n');
  });

  return [
    `${books.length} books by or about ${shelves.size} philosophers.`,
    ...lines,
  ].join('\n\n');
}

function formatPassage(passage: Passage, position: number): string {
  const parts = [
    `## ${position + 1}. ${passage.author || 'Unknown author'}, ${passage.title}`,
    `Book id: ${passage.bookId} | passage ${passage.index}`,
  ];
  if (passage.before) parts.push(`<before>\n${passage.before}\n</before>`);
  parts.push(`<passage>\n${passage.text}\n</passage>`);
  if (passage.after) parts.push(`<after>\n${passage.after}\n</after>`);
  return parts.join('\n');
}

function optionalText(value: unknown, name: string): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== 'string') {
    throw new UserFacingError(`"${name}" must be text.`);
  }
  if (value.length > MAX_QUERY_LENGTH) {
    throw new UserFacingError(
      `"${name}" is too long. Keep it under ${MAX_QUERY_LENGTH} characters.`
    );
  }
  return value.trim() || undefined;
}

function readLimit(value: unknown): number {
  const limit = Number(value ?? DEFAULT_LIMIT);
  if (!Number.isFinite(limit)) return DEFAULT_LIMIT;
  return Math.min(MAX_LIMIT, Math.max(1, Math.round(limit)));
}
