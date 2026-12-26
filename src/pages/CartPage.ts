import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly headerTitle: Locator;
  readonly cartItems: Locator;
  readonly itemNames: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.headerTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async assertLoaded(): Promise<void> {
    await test.step('CartPage.assertLoaded()', async () => {
      await expect(this.page).toHaveURL(/\/cart\.html$/);
      await expect(this.headerTitle).toHaveText('Your Cart');
    });
  }

  async assertItems(expectedProductNames: string[]): Promise<void> {
    await test.step(`CartPage.assertItems(${expectedProductNames.length} items)`, async () => {
      await expect(this.cartItems).toHaveCount(expectedProductNames.length);
      for (const name of expectedProductNames) {
        await expect(this.itemNames.filter({ hasText: name })).toBeVisible();
      }
    });
  }

  async removeItem(productName: string): Promise<void> {
    await test.step(`CartPage.removeItem("${productName}")`, async () => {
      const item = this.cartItems.filter({
        has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }),
      });
      await item.getByRole('button', { name: 'Remove' }).click();
    });
  }

  async continueShopping(): Promise<void> {
    await test.step('CartPage.continueShopping()', async () => {
      await this.continueShoppingButton.click();
    });
  }

  async proceedToCheckout(): Promise<void> {
    await test.step('CartPage.proceedToCheckout()', async () => {
      await this.checkoutButton.click();
    });
  }
}

