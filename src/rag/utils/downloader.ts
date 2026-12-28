/**
 * Utility for downloading texts from Project Gutenberg and other sources
 */

import { mkdir, writeFile, exists } from 'fs/promises';
import { join } from 'path';
import { TEXT_SOURCES, type TextSource } from '../sources';
import type { TextPart } from '../../constants/philosophers';
import { extractTextFromFile } from './textExtractor';

const TEXTS_DIR = join(import.meta.dir, '..', 'texts');

/**
 * Ensure the texts directory exists
 */
async function ensureTextsDir(): Promise<void> {
  if (!(await exists(TEXTS_DIR))) {
    await mkdir(TEXTS_DIR, { recursive: true });
  }
}

/**
 * Clean Gutenberg text by removing header/footer boilerplate
 */
function cleanGutenbergText(text: string): string {
  // Find the start of the actual content (after Gutenberg header)
  const startMarkers = [
    '*** START OF THE PROJECT GUTENBERG EBOOK',
    '*** START OF THIS PROJECT GUTENBERG EBOOK',
    '*END*THE SMALL PRINT',
    '***START OF THE PROJECT GUTENBERG EBOOK',
  ];

  const endMarkers = [
    '*** END OF THE PROJECT GUTENBERG EBOOK',
    '*** END OF THIS PROJECT GUTENBERG EBOOK',
    '***END OF THE PROJECT GUTENBERG EBOOK',
    'End of the Project Gutenberg EBook',
    'End of Project Gutenberg',
  ];

  let content = text;

  // Find and remove header
  for (const marker of startMarkers) {
    const startIndex = content.indexOf(marker);
    if (startIndex !== -1) {
      // Find the end of the line containing the marker
      const lineEnd = content.indexOf('\n', startIndex);
      if (lineEnd !== -1) {
        content = content.substring(lineEnd + 1);
      }
      break;
    }
  }

  // Find and remove footer
  for (const marker of endMarkers) {
    const endIndex = content.indexOf(marker);
    if (endIndex !== -1) {
      content = content.substring(0, endIndex);
      break;
    }
  }

  // Clean up excessive whitespace
  content = content
    .replace(/\r\n/g, '\n') // Normalize line endings
    .replace(/\n{4,}/g, '\n\n\n') // Max 3 newlines
    .trim();

  return content;
}

/**
 * Clean CCEL text by removing the indexes and reference links after the work
 */
function cleanCcelText(text: string): string {
  const content = text.replace(/\r\n/g, '\n');
  const indexes = content.search(/\n[ \t]*_{20,}\s+Indexes\s+_{20,}/);
  const colophon = content.search(
    /\n[ \t]*This document is from the Christian Classics Ethereal/
  );
  const end = indexes !== -1 ? indexes : colophon;

  return (end !== -1 ? content.substring(0, end) : content).trim();
}

/**
 * Clean Internet Classics Archive text. Some files are saved copies of a web
 * page, with a banner in front of the <pre> block that holds the work.
 */
function cleanClassicsArchiveText(text: string): string {
  let content = text.replace(/\r\n/g, '\n');

  const pre = content.match(/<pre>([\s\S]*?)(?:<\/pre>|$)/i);
  if (/^\s*</.test(content) && pre) {
    content = pre[1]!;
  }

  const footer = content.search(/\n-{20,}\s+Copyright statement:/);
  return (footer !== -1 ? content.substring(0, footer) : content).trim();
}

/**
 * Remove the footnotes that CCEL prints between ruled lines after each
 * chapter, the numbers in the text that point to them, and dashed rules
 */
function removeCcelNotes(text: string): string {
  return text
    .split(/\n[ \t]*_{20,}[ \t]*(?=\n|$)/)
    .filter(block => !/^\s*\[\d+\]\s/.test(block))
    .join('\n\n')
    .replace(/ ?\[\d+\]/g, '')
    .replace(/^[ \t]*-{10,}[ \t]*$/gm, '');
}

/**
 * Remove what a scanned book on archive.org repeats on every page: the
 * scanner's credit and the running title with its page number. Words that a
 * soft hyphen splits at the end of a line are joined.
 */
function removeScannedPageLines(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter(
      line =>
        !/^\s*Digiti\s?zed by( G[0o]{2}gle)?\s*$/i.test(line) &&
        !/^\s*(\d[\d ]{0,3}\s+[A-Z][^a-z]{3,}|[A-Z][^a-z]{3,}\s\d{1,3})\s*$/.test(
          line
        )
    )
    .join('\n')
    .replace(/\u00ad\s*/g, '');
}

/**
 * Remove the mark the PDF reader leaves between pages. It reads "-- 5 of 90 --"
 * until the general cleaning takes the numbers out.
 */
function removePdfPageMarks(text: string): string {
  return text
    .replace(/^-- --$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Find words in a text, however its lines are broken
 */
function findWords(text: string, words: string, after = 0): number {
  const pattern = words
    .trim()
    .split(/\s+/)
    .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('\\s+');
  const index = text.slice(after).search(new RegExp(pattern));

  return index === -1 ? -1 : after + index;
}

/**
 * Keep only the parts of a file that belong to a work. Words that can't be
 * found fail the download, so that a changed file is never indexed uncut.
 */
function selectParts(text: string, parts: TextPart[]): string {
  return parts
    .map(({ from, to }) => {
      const start = findWords(text, from);
      if (start === -1) throw new Error(`"${from}" is not in the file`);

      const end = to ? findWords(text, to, start + 1) : text.length;
      if (end === -1) throw new Error(`"${to}" does not follow "${from}"`);

      return text.substring(start, end).trim();
    })
    .join('\n\n');
}

/**
 * Download a single text source
 */
export async function downloadText(
  source: TextSource
): Promise<{ success: boolean; path?: string; error?: string }> {
  await ensureTextsDir();

  // Determine file extension based on format
  const ext = source.format === 'pdf' ? 'pdf' : 'txt';
  const filePath = join(TEXTS_DIR, `${source.id}.${ext}`);

  // Check if already downloaded
  if (await exists(filePath)) {
    console.log(`✓ Already downloaded: ${source.title}`);
    return { success: true, path: filePath };
  }

  try {
    console.log(`⬇ Downloading: ${source.title}...`);

    const response = await fetch(source.url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; PhilosopherRAG/1.0; Educational)',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    // Handle PDF files differently from text files
    if (source.format === 'pdf') {
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      await writeFile(filePath, buffer);
      console.log(`✓ Downloaded: ${source.title} (${buffer.length} bytes)`);
    } else {
      let text = await response.text();

      // Remove text around the work that the source site adds
      if (source.url.includes('gutenberg.org')) {
        text = cleanGutenbergText(text);
      } else if (source.url.includes('ccel.org')) {
        text = cleanCcelText(text);
      } else if (source.url.includes('classics.mit.edu')) {
        text = cleanClassicsArchiveText(text);
      }

      if (source.parts) {
        if (source.url.includes('ccel.org')) {
          text = removeCcelNotes(text);
        } else if (source.url.includes('archive.org')) {
          text = removeScannedPageLines(text);
        }
        text = selectParts(text, source.parts);
      }

      // Write to file
      await writeFile(filePath, text, 'utf-8');
      console.log(`✓ Downloaded: ${source.title} (${text.length} chars)`);
    }

    return { success: true, path: filePath };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error(`✗ Failed to download ${source.title}: ${errorMsg}`);
    return { success: false, error: errorMsg };
  }
}

/**
 * Download multiple text sources
 */
export async function downloadTexts(
  sources: TextSource[]
): Promise<{ downloaded: number; failed: number; errors: string[] }> {
  const results = { downloaded: 0, failed: 0, errors: [] as string[] };

  for (const source of sources) {
    const result = await downloadText(source);
    if (result.success) {
      results.downloaded++;
    } else {
      results.failed++;
      results.errors.push(`${source.title}: ${result.error}`);
    }

    // Be nice to Gutenberg servers - small delay between requests
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  return results;
}

/**
 * Read a downloaded text file (supports both PDF and text files)
 */
export async function readDownloadedText(
  sourceId: string
): Promise<string | null> {
  // Try PDF first, then text
  const pdfPath = join(TEXTS_DIR, `${sourceId}.pdf`);
  const txtPath = join(TEXTS_DIR, `${sourceId}.txt`);

  if (await exists(pdfPath)) {
    const text = await extractTextFromFile(pdfPath);
    const parts = TEXT_SOURCES.find(s => s.id === sourceId)?.parts;
    return parts ? selectParts(removePdfPageMarks(text), parts) : text;
  } else if (await exists(txtPath)) {
    return await extractTextFromFile(txtPath);
  }

  return null;
}

/**
 * Get the path to a downloaded text file (checks both PDF and text)
 */
export function getTextPath(sourceId: string): string {
  // Return PDF path if it exists, otherwise return txt path
  const pdfPath = join(TEXTS_DIR, `${sourceId}.pdf`);
  const txtPath = join(TEXTS_DIR, `${sourceId}.txt`);
  return pdfPath; // Caller should use exists() to check
}

/**
 * Check if a text has been downloaded (checks both PDF and text formats)
 */
export async function isTextDownloaded(sourceId: string): Promise<boolean> {
  const pdfPath = join(TEXTS_DIR, `${sourceId}.pdf`);
  const txtPath = join(TEXTS_DIR, `${sourceId}.txt`);
  return (await exists(pdfPath)) || (await exists(txtPath));
}
