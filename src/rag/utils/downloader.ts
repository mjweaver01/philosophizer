/**
 * Utility for downloading texts from Project Gutenberg and other sources
 */

import { mkdir, writeFile, exists } from 'fs/promises';
import { join } from 'path';
import type { TextSource } from '../sources';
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
    return await extractTextFromFile(pdfPath);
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
