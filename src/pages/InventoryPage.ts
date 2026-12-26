import { expect, Locator, Page, test } from '@playwright/test';
import { SortOption } from '../data/testData';
import { BasePage } from './BasePage';
import { FooterComponent } from './FooterComponent';

export class InventoryPage extends BasePage {
  readonly headerTitle: Locator;
  readonly inventoryItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly burgerMenuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly logoutLink: Locator;
  readonly resetAppStateLink: Locator;
  readonly footer: FooterComponent;

  constructor(page: Page) {
    super(page);
    this.headerTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppStateLink = page.locator('[data-test="reset-sidebar-link"]');
    this.footer = new FooterComponent(page);
  }

  private productCard(productName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }),
    });
  }

  async assertLoaded(): Promise<void> {
    await test.step('InventoryPage.assertLoaded()', async () => {
      await expect(this.page).toHaveURL(/\/inventory\.html$/);
      await expect(this.headerTitle).toHaveText('Products');
      await expect(this.inventoryItems.first()).toBeVisible();
    });
  }

  async assertProductCount(expectedCount: number): Promise<void> {
    await test.step(`InventoryPage.assertProductCount(${expectedCount})`, async () => {
      await expect(this.inventoryItems).toHaveCount(expectedCount);
    });
  }

  async sortBy(option: SortOption): Promise<void> {
    await test.step(`InventoryPage.sortBy("${option}")`, async () => {
      await this.sortDropdown.selectOption(option);
      await expect(this.sortDropdown).toHaveValue(option);
    });
  }

  async getProductNames(): Promise<string[]> {
    return await test.step('InventoryPage.getProductNames()', async () => {
      return await this.itemNames.allTextContents();
    });
  }

  async getProductPrices(): Promise<number[]> {
    return await test.step('InventoryPage.getProductPrices()', async () => {
      const texts = await this.itemPrices.allTextContents();
      return texts.map((price) => parseFloat(price.replace('$', '')));
    });
  }

  async addProductToCart(productName: string): Promise<void> {
    await test.step(`InventoryPage.addProductToCart("${productName}")`, async () => {
      const card = this.productCard(productName);
      await card.getByRole('button', { name: 'Add to cart' }).click();
      await expect(card.getByRole('button', { name: 'Remove' })).toBeVisible();
    });
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await test.step(`InventoryPage.removeProductFromCart("${productName}")`, async () => {
      const card = this.productCard(productName);
      await card.getByRole('button', { name: 'Remove' }).click();
      await expect(card.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    });
  }

  async openProductDetails(productName: string): Promise<void> {
    await test.step(`InventoryPage.openProductDetails("${productName}")`, async () => {
      await this.productCard(productName)
        .locator('[data-test="inventory-item-name"]')
        .click();
    });
  }

  async assertCartBadgeCount(expectedCount: number): Promise<void> {
    await test.step(`InventoryPage.assertCartBadgeCount(${expectedCount})`, async () => {
      if (expectedCount === 0) {
        await expect(this.cartBadge).toBeHidden();
      } else {
        await expect(this.cartBadge).toHaveText(String(expectedCount));
      }
    });
  }

  async openCart(): Promise<void> {
    await test.step('InventoryPage.openCart()', async () => {
      await this.cartLink.click();
    });
  }

  async openSidebarMenu(): Promise<void> {
    await test.step('InventoryPage.openSidebarMenu()', async () => {
      await this.burgerMenuButton.click();
      await expect(this.logoutLink).toBeVisible();
    });
  }

  async closeSidebarMenu(): Promise<void> {
    await test.step('InventoryPage.closeSidebarMenu()', async () => {
      await this.closeMenuButton.click();
      await expect(this.logoutLink).toBeHidden();
    });
  }

  async logout(): Promise<void> {
    await test.step('InventoryPage.logout()', async () => {
      await this.openSidebarMenu();
      await this.logoutLink.click();
    });
  }

  async resetAppState(): Promise<void> {
    await test.step('InventoryPage.resetAppState()', async () => {
      await this.openSidebarMenu();
      await this.resetAppStateLink.click();
      await this.closeSidebarMenu();
    });
  }
}

