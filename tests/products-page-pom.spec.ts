import { test } from '@playwright/test';
import { ProductsPage } from '../src/pom/automationexercise/products.page.js';

test('products page POM', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  await productsPage.goto();
  await productsPage.verifyPageVisible();

  await test.step('Highlight heading all products', async () => {
    await productsPage.headingAllProducts.highlight();
  });

  await test.step('Highlight search product textbox', async () => {
    await productsPage.textboxSearchProduct.highlight();
  });

  await test.step('Highlight search button', async () => {
    await productsPage.buttonSearch.highlight();
  });

  await test.step('Highlight first product card', async () => {
    await productsPage.cataloge.cardsProductItems.first().highlight();
  });

  await test.step('Highlight first view product link', async () => {
    await productsPage.cataloge.linksViewProductItems.first().highlight();
  });

  await test.step('Highlight first add to cart trigger', async () => {
    await productsPage.cataloge.buttonsAddToCartItems.first().highlight();
  });

  await test.step('Highlight first brand link', async () => {
    await productsPage.linksBrandItems.first().highlight();
  });
});
