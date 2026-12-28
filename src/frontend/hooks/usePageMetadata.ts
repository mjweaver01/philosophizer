import { useEffect } from 'react';

const APP_NAME = 'Philosophizer';

// Keep in sync with the description in index.html
const DEFAULT_DESCRIPTION =
  'Philosophizer is a tool for exploring the works of philosophers and thinkers.';

interface PageMetadata {
  /** Shown before the app name in the tab. Omit for the app name alone. */
  title?: string;
  /** Falls back to the app's description. */
  description?: string;
}

/**
 * Sets the browser tab title and meta description for the current page.
 * Call it at the top of the page component, before any early return, so the
 * metadata is also right while the page is loading.
 */
export function usePageMetadata({ title, description }: PageMetadata) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME;
  }, [title]);

  useEffect(() => {
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description ?? DEFAULT_DESCRIPTION);
  }, [description]);
}
