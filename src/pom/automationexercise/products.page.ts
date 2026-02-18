import { expect, Locator, Page } from '@playwright/test';
import { CatalogeComponent } from './components/cataloge.component.js';
import { SiteHeaderComponent } from './components/site-header.component.js';
import { Site } from './site.js';

export class ProductsPage {
  readonly page: Page;
  readonly site: Site;
  readonly siteHeader: SiteHeaderComponent;
  readonly headingAllProducts: Locator;
  readonly textboxSearchProduct: Locator;
  readonly buttonSearch: Locator;
  readonly panelCategory: Locator;
  readonly panelBrands: Locator;
  readonly linksBrandItems: Locator;
  readonly cataloge: CatalogeComponent;
  readonly modalAdded: Locator;
  readonly linkViewCartInModal: Locator;
  readonly buttonContinueShopping: Locator;

  constructor(page: Page) {
    this.page = page;
    this.site = new Site(page);
    this.siteHeader = new SiteHeaderComponent(page);
    this.headingAllProducts = page.getByRole('heading', { level: 2, name: 'All Products' });
    this.textboxSearchProduct = page.getByRole('textbox', { name: 'Search Product' });
    this.buttonSearch = page.locator('#submit_search');
    this.panelCategory = page.locator('.left-sidebar').getByRole('heading', { level: 2, name: 'Category' });
    this.panelBrands = page.locator('.left-sidebar').getByRole('heading', { level: 2, name: 'Brands' });
    this.linksBrandItems = page.locator('.brands_products a');
    this.cataloge = new CatalogeComponent(page);
    this.modalAdded = page.locator('#cartModal');
    this.linkViewCartInModal = this.modalAdded.getByRole('link', { name: 'View Cart' });
    this.buttonContinueShopping = this.modalAdded.getByRole('button', { name: 'Continue Shopping' });
  }

  async goto(): Promise<void> {
    await this.page.goto('https://automationexercise.com/products');
    await this.site.dismissConsentIfPresent();
  }

  async verifyPageVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/automationexercise\.com\/products/);
    await expect(this.siteHeader.linkProducts).toBeVisible();
    await expect(this.headingAllProducts).toBeVisible();
    await expect(this.textboxSearchProduct).toBeVisible();
    await expect(this.panelCategory).toBeVisible();
    await expect(this.panelBrands).toBeVisible();
    await expect(this.cataloge.cardsProductItems.first()).toBeVisible();
  }

  async searchProduct(query: string): Promise<void> {
    await this.textboxSearchProduct.fill(query);
    await this.buttonSearch.click();
  }

  async clickBrandByName(brandName: string): Promise<void> {
    await this.page.getByRole('link', { name: new RegExp(brandName, 'i') }).click();
  }

  async clickViewProductByIndex(index: number): Promise<void> {
    await this.cataloge.linksViewProductItems.nth(index).click();
  }

  async addProductToCartByIndex(index: number): Promise<void> {
    await this.cataloge.buttonsAddToCartItems.nth(index).click();
    await expect(this.modalAdded).toBeVisible();
  }
}
