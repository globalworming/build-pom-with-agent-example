import { Locator, Page } from '@playwright/test';

export class SiteHeaderComponent {
  readonly linkHome: Locator;
  readonly linkProducts: Locator;

  constructor(page: Page) {
    this.linkHome = page.getByRole('link', { name: /Home/i });
    this.linkProducts = page.getByRole('link', { name: /Products/i });
  }
}
