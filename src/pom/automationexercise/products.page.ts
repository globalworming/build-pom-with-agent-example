import { expect, Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly headingAllProducts: Locator;
  readonly textboxSearchProduct: Locator;
  readonly buttonSearch: Locator;
  readonly panelCategory: Locator;
  readonly panelBrands: Locator;
  readonly linksBrandItems: Locator;
  readonly cardsProductItems: Locator;
  readonly linksViewProductItems: Locator;
  readonly buttonsAddToCartItems: Locator;
  readonly modalAdded: Locator;
  readonly linkViewCartInModal: Locator;
  readonly buttonContinueShopping: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headingAllProducts = page.getByRole('heading', { level: 2, name: 'All Products' });
    this.textboxSearchProduct = page.getByRole('textbox', { name: 'Search Product' });
    this.buttonSearch = page.locator('#submit_search');
    this.panelCategory = page.locator('.left-sidebar').getByRole('heading', { level: 2, name: 'Category' });
    this.panelBrands = page.locator('.left-sidebar').getByRole('heading', { level: 2, name: 'Brands' });
    this.linksBrandItems = page.locator('.brands_products a');
    this.cardsProductItems = page.locator('.features_items .product-image-wrapper');
    this.linksViewProductItems = page.locator('.features_items a[href^="/product_details/"]');
    this.buttonsAddToCartItems = page.locator('.features_items .add-to-cart');
    this.modalAdded = page.locator('#cartModal');
    this.linkViewCartInModal = this.modalAdded.getByRole('link', { name: 'View Cart' });
    this.buttonContinueShopping = this.modalAdded.getByRole('button', { name: 'Continue Shopping' });
  }

  async goto(): Promise<void> {
    await this.page.goto('https://automationexercise.com/products');
  }

  async verifyPageVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/automationexercise\.com\/products/);
    await expect(this.headingAllProducts).toBeVisible();
    await expect(this.textboxSearchProduct).toBeVisible();
    await expect(this.panelCategory).toBeVisible();
    await expect(this.panelBrands).toBeVisible();
    await expect(this.cardsProductItems.first()).toBeVisible();
  }

  async searchProduct(query: string): Promise<void> {
    await this.textboxSearchProduct.fill(query);
    await this.buttonSearch.click();
  }

  async clickBrandByName(brandName: string): Promise<void> {
    await this.page.getByRole('link', { name: new RegExp(brandName, 'i') }).click();
  }

  async clickViewProductByIndex(index: number): Promise<void> {
    await this.linksViewProductItems.nth(index).click();
  }

  async addProductToCartByIndex(index: number): Promise<void> {
    await this.buttonsAddToCartItems.nth(index).click();
    await expect(this.modalAdded).toBeVisible();
  }
}
