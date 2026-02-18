import { test } from '@playwright/test';
import { AccountInformationPage } from '../src/pom/automationexercise/account-information.page.js';
import { SignupLoginPage } from '../src/pom/automationexercise/signup-login.page.js';

test('account information page POM selectors', async ({ page }) => {
  const signupLoginPage = new SignupLoginPage(page);
  const accountInformationPage = new AccountInformationPage(page);
  const timestamp = Date.now();

  await signupLoginPage.goto();

  await test.step('Fill new user signup and continue to account information page', async () => {
    await signupLoginPage.fillNewUserSignup(`POM User ${timestamp}`, `pom.user.${timestamp}@example.com`);
    await signupLoginPage.clickSignup();
    await accountInformationPage.verifyEnterAccountInformationVisible();
  });

  await test.step('Highlight account information heading', async () => {
    await accountInformationPage.headingEnterAccountInformation.highlight();
  });

  await test.step('Highlight title radio', async () => {
    await accountInformationPage.radioTitleMr.highlight();
  });

  await test.step('Highlight identity section fields', async () => {
    await accountInformationPage.inputName.highlight();
    await accountInformationPage.inputEmail.highlight();
    await accountInformationPage.inputPassword.highlight();
    await accountInformationPage.selectDays.highlight();
    await accountInformationPage.selectMonths.highlight();
    await accountInformationPage.selectYears.highlight();
  });

  await test.step('Highlight preference checkboxes', async () => {
    await accountInformationPage.checkboxNewsletter.highlight();
    await accountInformationPage.checkboxSpecialOffers.highlight();
  });

  await test.step('Highlight address information heading', async () => {
    await accountInformationPage.headingAddressInformation.highlight();
  });

  await test.step('Highlight address section fields', async () => {
    await accountInformationPage.inputFirstName.highlight();
    await accountInformationPage.inputLastName.highlight();
    await accountInformationPage.inputCompany.highlight();
    await accountInformationPage.inputAddress1.highlight();
    await accountInformationPage.inputAddress2.highlight();
    await accountInformationPage.selectCountry.highlight();
    await accountInformationPage.inputState.highlight();
    await accountInformationPage.inputCity.highlight();
    await accountInformationPage.inputZipcode.highlight();
    await accountInformationPage.inputMobileNumber.highlight();
  });

  await test.step('Highlight create account button', async () => {
    await accountInformationPage.buttonCreateAccount.highlight();
  });
});
