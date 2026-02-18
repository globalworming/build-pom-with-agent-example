import { Locator, Page } from '@playwright/test';

export class Site {
  readonly page: Page;
  readonly buttonConsent: Locator;

  constructor(page: Page) {
    this.page = page;
    this.buttonConsent = page.getByRole('button', { name: 'Consent' });
  }

  async dismissConsentIfPresent(): Promise<void> {
    const appearedWithinTimeout = await this.buttonConsent
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (appearedWithinTimeout) {
      await this.buttonConsent.click();
    }
  }
}
