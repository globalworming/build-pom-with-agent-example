import { test } from '@playwright/test';
import { HomePage } from '../src/pom/automationexercise/home.page.js';

test('interactive validation: user is on homepage', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.presence();
});
