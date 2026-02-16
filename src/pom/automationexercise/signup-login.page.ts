import { expect, Locator, Page } from '@playwright/test';

export class SignupLoginPage {
  readonly page: Page;
  readonly headingNewUserSignup: Locator;
  readonly textboxSignupName: Locator;
  readonly textboxSignupEmailAddress: Locator;
  readonly buttonSignup: Locator;
  readonly sectionNewUserSignup: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sectionNewUserSignup = page.locator('.signup-form');
    this.headingNewUserSignup = this.sectionNewUserSignup.getByRole('heading', { level: 2, name: 'New User Signup!' });
    this.textboxSignupName = this.sectionNewUserSignup.getByRole('textbox', { name: 'Name' });
    this.textboxSignupEmailAddress = this.sectionNewUserSignup.getByRole('textbox', { name: 'Email Address' });
    this.buttonSignup = this.sectionNewUserSignup.getByRole('button', { name: 'Signup' });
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
