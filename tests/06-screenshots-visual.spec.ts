import { PRODUCTS } from '../src/data/testData';
import { test } from '../src/fixtures/pageFixtures';

test.describe('Screenshots & Report Attachments @screenshots', () => {
  test('should capture full-page, element, and masked screenshots in the report @smoke', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    // 1. Full-page screenshot
    await authenticatedInventoryPage.captureScreenshot('inventory-full-page', { fullPage: true });

    // 2. Element-level screenshot of the first product card
    const firstCard = authenticatedInventoryPage.inventoryItems.first();
    await authenticatedInventoryPage.captureElementScreenshot(firstCard, 'first-product-card');

    // 3. Screenshot with sensitive/dynamic elements masked (e.g., prices)
    await authenticatedInventoryPage.captureScreenshot('inventory-masked-prices', {
      fullPage: true,
      mask: [authenticatedInventoryPage.itemPrices],
    });

    // 4. Add item and capture cart summary element screenshot
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack.name);
    await authenticatedInventoryPage.openCart();
    await cartPage.assertLoaded();
    await cartPage.captureElementScreenshot(cartPage.cartItems.first(), 'cart-item-card');
  });
});

