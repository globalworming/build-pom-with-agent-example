import { test } from '@playwright/test';
import { SignupLoginPage } from '../src/pom/automationexercise/signup-login.page.js';
import { HomePage } from '../src/pom/automationexercise/home.page.js';
import { AccountInformationPage } from '../src/pom/automationexercise/account-information.page.js';

test.describe('Automation Exercise - Test Case 1', () => {
  test('Register User', async ({ page }) => {
    const homePage = new HomePage(page);
    const signupLoginPage = new SignupLoginPage(page);
    const accountInformationPage = new AccountInformationPage(page);
    const timestamp = Date.now();
    const newUserName = `Test User ${timestamp}`;
    const newUserEmail = `test.user.${timestamp}@example.com`;

    await test.step('1. Launch browser', async () => {
    });

    await test.step('2. Navigate to url http://automationexercise.com', async () => {
      await page.goto('https://automationexercise.com');
    });

    await test.step('3. Verify that home page is visible successfully', async () => {
      await homePage.presence();
    });

    await test.step("4. Click on 'Signup / Login' button", async () => {
      await homePage.linkSignupLogin.click();
    });

    await test.step("5. Verify 'New User Signup!' is visible", async () => {
      await signupLoginPage.verifyNewUserSignupVisible();
    });

    await test.step('6. Enter name and email address', async () => {
      await signupLoginPage.fillNewUserSignup(newUserName, newUserEmail);
    });

    await test.step("7. Click 'Signup' button", async () => {
      await signupLoginPage.clickSignup();
    });

    await test.step("8. Verify that 'ENTER ACCOUNT INFORMATION' is visible", async () => {
      await accountInformationPage.verifyEnterAccountInformationVisible();
    });

    await test.step('9. Fill details: Title, Name, Email, Password, Date of birth', async () => {
      await accountInformationPage.fillAccountIdentity('P@ssw0rd123', '10', '5', '1994');
    });

    await test.step("10. Select checkbox 'Sign up for our newsletter!'", async () => {
      await accountInformationPage.setNewsletter(true);
    });

    await test.step("11. Select checkbox 'Receive special offers from our partners!'", async () => {
      await accountInformationPage.setSpecialOffers(true);
    });

    await test.step('12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number', async () => {
      await accountInformationPage.fillAddressDetails({
        firstName: 'Test',
        lastName: 'User',
        company: 'Automation Inc',
        address1: '123 Test Street',
        address2: 'Suite 4B',
        country: 'United States',
        state: 'California',
        city: 'San Francisco',
        zipcode: '94105',
        mobileNumber: '1234567890',
      });
    });

    await test.step("13. Click 'Create Account' button", async () => {
      await accountInformationPage.clickCreateAccount();
    });

    await test.step("14. Verify that 'ACCOUNT CREATED!' is visible", async () => {
      await homePage.verifyAccountCreatedVisible();
    });

    await test.step("15. Click 'Continue' button", async () => {
      await homePage.clickContinue();
    });

    await test.step("16. Verify that 'Logged in as username' is visible", async () => {
      await homePage.verifyLoggedInAsVisible();
    });

    await test.step("17. Click 'Delete Account' button", async () => {
      await homePage.clickDeleteAccount();
    });

    await test.step("18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button", async () => {
      await homePage.verifyAccountDeletedVisible();
      await homePage.clickContinue();
    });
  });
});
