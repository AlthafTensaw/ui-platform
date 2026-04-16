import type { PageRegistry } from './pageCompositionTypes';

/**
 * Page Registry — add page compositions as pages are built.
 */
export const pageRegistry: PageRegistry = {};

export function registerPage(page: PageRegistry[string]): void {
  pageRegistry[page.pageId] = page;
}
