import { expect, Locator, Page } from '@playwright/test';
import { CatalogeComponent } from './components/cataloge.component.js';
import { SiteHeaderComponent } from './components/site-header.component.js';

export class HomePage {
  readonly page: Page;
  readonly siteHeader: SiteHeaderComponent;
  readonly linkSignupLogin: Locator;
  readonly linkDeleteAccount: Locator;
  readonly textLoggedInAs: Locator;
  readonly headingAccountCreated: Locator;
  readonly headingAccountDeleted: Locator;
  readonly buttonContinue: Locator;
  readonly headingAutomationExercise: Locator;
  readonly cataloge: CatalogeComponent;

  constructor(page: Page) {
    this.page = page;
    this.siteHeader = new SiteHeaderComponent(page);
    this.cataloge = new CatalogeComponent(page);
    this.linkSignupLogin = page.getByRole('link', { name: /Signup \/ Login/i });
    this.linkDeleteAccount = page.getByRole('link', { name: /Delete Account/i });
    this.textLoggedInAs = page.locator('a').filter({ hasText: 'Logged in as' });
    this.headingAccountCreated = page.getByRole('heading', { name: 'Account Created!' });
    this.headingAccountDeleted = page.getByRole('heading', { name: 'Account Deleted!' });
    this.buttonContinue = page.getByRole('link', { name: 'Continue' });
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
    await expect(this.siteHeader.linkHome).toBeVisible();
  }

  async verifyLoggedInAsVisible(): Promise<void> {
    await expect(this.textLoggedInAs).toBeVisible();
  }

  async clickDeleteAccount(): Promise<void> {
    await this.linkDeleteAccount.click();
  }

  async verifyAccountCreatedVisible(): Promise<void> {
    await expect(this.headingAccountCreated).toBeVisible();
  }

  async verifyAccountDeletedVisible(): Promise<void> {
    await expect(this.headingAccountDeleted).toBeVisible();
  }

  async clickContinue(): Promise<void> {
    await this.buttonContinue.click();
  }
}
