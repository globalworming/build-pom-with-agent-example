import { Locator, Page } from '@playwright/test';

export class CatalogeComponent {
  readonly sectionCatalogeContainer: Locator;
  readonly cardsProductItems: Locator;
  readonly linksViewProductItems: Locator;
  readonly buttonsAddToCartItems: Locator;

  constructor(page: Page) {
    this.sectionCatalogeContainer = page.locator('.features_items').first();
    this.cardsProductItems = this.sectionCatalogeContainer.locator('.product-image-wrapper');
    this.linksViewProductItems = this.sectionCatalogeContainer.locator('a[href^="/product_details/"]');
    this.buttonsAddToCartItems = this.sectionCatalogeContainer.locator('.add-to-cart');
  }
}
