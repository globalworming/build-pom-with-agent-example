import { expect, Locator, Page } from '@playwright/test';

export class ExamplePage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1 });
  }

  /**
   * perform shortest path to this component
   */
  async goto(): Promise<void> {
    await this.page.goto('https://example.com');
  }

  async validateHeading(expectedText: string): Promise<void> {
    await expect(this.heading).toContainText(expectedText);
  }
}
