import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;
  readonly productImage: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDescription = page.locator('[data-test="inventory-item-desc"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.productImage = page.locator('.inventory_details_img');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.removeButton = page.locator('[data-test="remove"]');
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
  }

  async assertLoaded(expectedName: string): Promise<void> {
    await test.step(`ProductDetailsPage.assertLoaded("${expectedName}")`, async () => {
      await expect(this.page).toHaveURL(/\/inventory-item\.html\?id=\d+/);
      await expect(this.productName).toHaveText(expectedName);
      await expect(this.productImage).toBeVisible();
      await expect(this.productDescription).not.toBeEmpty();
    });
  }

  async assertPrice(expectedPrice: string): Promise<void> {
    await test.step(`ProductDetailsPage.assertPrice("${expectedPrice}")`, async () => {
      await expect(this.productPrice).toHaveText(expectedPrice);
    });
  }

  async addToCart(): Promise<void> {
    await test.step('ProductDetailsPage.addToCart()', async () => {
      await this.addToCartButton.click();
      await expect(this.removeButton).toBeVisible();
    });
  }

  async removeFromCart(): Promise<void> {
    await test.step('ProductDetailsPage.removeFromCart()', async () => {
      await this.removeButton.click();
      await expect(this.addToCartButton).toBeVisible();
    });
  }

  async backToProducts(): Promise<void> {
    await test.step('ProductDetailsPage.backToProducts()', async () => {
      await this.backToProductsButton.click();
    });
  }
}

