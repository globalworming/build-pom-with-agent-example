import { expect, Locator, Page } from '@playwright/test';

export class AccountInformationPage {
  readonly page: Page;
  readonly headingEnterAccountInformation: Locator;
  readonly radioTitleMr: Locator;
  readonly inputName: Locator;
  readonly inputEmail: Locator;
  readonly inputPassword: Locator;
  readonly selectDays: Locator;
  readonly selectMonths: Locator;
  readonly selectYears: Locator;
  readonly checkboxNewsletter: Locator;
  readonly checkboxSpecialOffers: Locator;
  readonly headingAddressInformation: Locator;
  readonly inputFirstName: Locator;
  readonly inputLastName: Locator;
  readonly inputCompany: Locator;
  readonly inputAddress1: Locator;
  readonly inputAddress2: Locator;
  readonly selectCountry: Locator;
  readonly inputState: Locator;
  readonly inputCity: Locator;
  readonly inputZipcode: Locator;
  readonly inputMobileNumber: Locator;
  readonly buttonCreateAccount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headingEnterAccountInformation = page.getByRole('heading', { name: 'Enter Account Information' });
    this.radioTitleMr = page.locator('#id_gender1');
    this.inputName = page.locator('#name');
    this.inputEmail = page.locator('#email');
    this.inputPassword = page.locator('#password');
    this.selectDays = page.locator('#days');
    this.selectMonths = page.locator('#months');
    this.selectYears = page.locator('#years');
    this.checkboxNewsletter = page.locator('#newsletter');
    this.checkboxSpecialOffers = page.locator('#optin');
    this.headingAddressInformation = page.getByRole('heading', { name: 'Address Information' });
    this.inputFirstName = page.locator('#first_name');
    this.inputLastName = page.locator('#last_name');
    this.inputCompany = page.locator('#company');
    this.inputAddress1 = page.locator('#address1');
    this.inputAddress2 = page.locator('#address2');
    this.selectCountry = page.locator('#country');
    this.inputState = page.locator('#state');
    this.inputCity = page.locator('#city');
    this.inputZipcode = page.locator('#zipcode');
    this.inputMobileNumber = page.locator('#mobile_number');
    this.buttonCreateAccount = page.getByRole('button', { name: 'Create Account' });
  }

  async verifyEnterAccountInformationVisible(): Promise<void> {
    await expect(this.headingEnterAccountInformation).toBeVisible();
  }

  async fillAccountIdentity(password: string, day: string, month: string, year: string): Promise<void> {
    await this.radioTitleMr.check();
    await this.inputPassword.fill(password);
    await this.selectDays.selectOption(day);
    await this.selectMonths.selectOption(month);
    await this.selectYears.selectOption(year);
  }

  async setNewsletter(enabled: boolean): Promise<void> {
    if (enabled) {
      await this.checkboxNewsletter.check();
      return;
    }
    await this.checkboxNewsletter.uncheck();
  }

  async setSpecialOffers(enabled: boolean): Promise<void> {
    if (enabled) {
      await this.checkboxSpecialOffers.check();
      return;
    }
    await this.checkboxSpecialOffers.uncheck();
  }

  async fillAddressDetails(details: {
    firstName: string;
    lastName: string;
    company: string;
    address1: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
  }): Promise<void> {
    await this.inputFirstName.fill(details.firstName);
    await this.inputLastName.fill(details.lastName);
    await this.inputCompany.fill(details.company);
    await this.inputAddress1.fill(details.address1);
    await this.inputAddress2.fill(details.address2);
    await this.selectCountry.selectOption(details.country);
    await this.inputState.fill(details.state);
    await this.inputCity.fill(details.city);
    await this.inputZipcode.fill(details.zipcode);
    await this.inputMobileNumber.fill(details.mobileNumber);
  }

  async clickCreateAccount(): Promise<void> {
    await this.buttonCreateAccount.click();
  }
}
