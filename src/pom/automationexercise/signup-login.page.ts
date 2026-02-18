import { expect, Locator, Page } from '@playwright/test';
import { Site } from './site.js';

export class SignupLoginPage {
  readonly page: Page;
  readonly site: Site;
  readonly headingNewUserSignup: Locator;
  readonly textboxSignupName: Locator;
  readonly textboxSignupEmailAddress: Locator;
  readonly buttonSignup: Locator;
  readonly sectionNewUserSignup: Locator;

  constructor(page: Page) {
    this.page = page;
    this.site = new Site(page);
    this.sectionNewUserSignup = page.locator('.signup-form');
    this.headingNewUserSignup = this.sectionNewUserSignup.getByRole('heading', { level: 2, name: 'New User Signup!' });
    this.textboxSignupName = this.sectionNewUserSignup.getByRole('textbox', { name: 'Name' });
    this.textboxSignupEmailAddress = this.sectionNewUserSignup.getByRole('textbox', { name: 'Email Address' });
    this.buttonSignup = this.sectionNewUserSignup.getByRole('button', { name: 'Signup' });
  }

  async goto(): Promise<void> {
    await this.page.goto('https://automationexercise.com/login');
    await this.site.dismissConsentIfPresent();
  }

  async verifyNewUserSignupVisible(): Promise<void> {
    await expect(this.headingNewUserSignup).toBeVisible();
  }

  async fillNewUserSignup(name: string, emailAddress: string): Promise<void> {
    await this.textboxSignupName.fill(name);
    await this.textboxSignupEmailAddress.fill(emailAddress);
  }

  async clickSignup(): Promise<void> {
    await this.buttonSignup.click();
  }
}
