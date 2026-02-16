import { expect, Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly linkHome: Locator;
  readonly headingAutomationExercise: Locator;

  constructor(page: Page) {
    this.page = page;
    this.linkHome = page.getByRole('link', { name: /Home/i });
    this.headingAutomationExercise = page.getByRole('heading', { level: 1, name: 'AutomationExercise' });
  }

  async goto(): Promise<void> {
    await this.page.goto('https://automationexercise.com/');
  }

  async dismissConsentIfPresent(): Promise<void> {
    const consentButton = this.page.getByRole('button', { name: 'Consent' });
    if (await consentButton.isVisible().catch(() => false)) {
      await consentButton.click();
    }
  }

  async presence(): Promise<void> {
    await this.dismissConsentIfPresent();
    await expect(this.page).toHaveURL(/automationexercise\.com\/?$/);
    await expect(this.headingAutomationExercise).toBeVisible();
    await expect(this.linkHome).toBeVisible();
  }
}
