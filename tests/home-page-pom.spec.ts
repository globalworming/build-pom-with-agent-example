import { test } from '@playwright/test';
import { HomePage } from '../src/pom/automationexercise/home.page.js';

test('home page POM selectors', async ({ page }) => {
  const homePage = new HomePage(page);

  await test.step('Navigate home page and verify section', async () => {
    await homePage.goto();
    await homePage.presence();
  });

  await test.step('Highlight shared component selectors on home page', async () => {
    await homePage.siteHeader.linkHome.highlight();
    await homePage.siteHeader.linkProducts.highlight();
  });

  await test.step('Highlight home page selectors', async () => {
    await homePage.headingAutomationExercise.highlight();
  });

  await test.step('Highlight first product card', async () => {
    await homePage.cataloge.cardsProductItems.first().highlight();
  });

  await test.step('Highlight first view product link', async () => {
    await homePage.cataloge.linksViewProductItems.first().highlight();
  });

  await test.step('Highlight first add to cart trigger', async () => {
    await homePage.cataloge.buttonsAddToCartItems.first().highlight();
  });

});
