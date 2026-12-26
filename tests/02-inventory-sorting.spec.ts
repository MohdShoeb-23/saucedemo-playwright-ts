import { PRODUCTS } from '../src/data/testData';
import { expect, test } from '../src/fixtures/pageFixtures';

test.describe('Inventory & Product Sorting @inventory', () => {
  test('should display 6 products with valid names and positive prices @smoke', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.assertProductCount(6);
    const names = await authenticatedInventoryPage.getProductNames();
    const prices = await authenticatedInventoryPage.getProductPrices();

    expect(names.length).toBe(6);
    expect(prices.every((price) => price > 0)).toBeTruthy();
  });

  test('should sort products alphabetically A to Z and Z to A @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.sortBy('az');
    const namesAsc = await authenticatedInventoryPage.getProductNames();
    const expectedAsc = [...namesAsc].sort((a, b) => a.localeCompare(b));
    expect(namesAsc).toEqual(expectedAsc);

    await authenticatedInventoryPage.sortBy('za');
    const namesDesc = await authenticatedInventoryPage.getProductNames();
    const expectedDesc = [...namesDesc].sort((a, b) => b.localeCompare(a));
    expect(namesDesc).toEqual(expectedDesc);
  });

  test('should sort products by price low to high and high to low @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.sortBy('lohi');
    const pricesLowToHigh = await authenticatedInventoryPage.getProductPrices();
    expect(pricesLowToHigh).toEqual([...pricesLowToHigh].sort((a, b) => a - b));

    await authenticatedInventoryPage.sortBy('hilo');
    const pricesHighToLow = await authenticatedInventoryPage.getProductPrices();
    expect(pricesHighToLow).toEqual([...pricesHighToLow].sort((a, b) => b - a));
    await authenticatedInventoryPage.captureScreenshot('sorted-high-to-low');
  });

  test('should open product details page, add/remove item, and return to inventory @regression', async ({
    authenticatedInventoryPage,
    productDetailsPage,
  }) => {
    await authenticatedInventoryPage.openProductDetails(PRODUCTS.backpack.name);
    await productDetailsPage.assertLoaded(PRODUCTS.backpack.name);
    await productDetailsPage.assertPrice(`$${PRODUCTS.backpack.price.toFixed(2)}`);

    await productDetailsPage.addToCart();
    await authenticatedInventoryPage.assertCartBadgeCount(1);
    await productDetailsPage.captureScreenshot('product-details-added');

    await productDetailsPage.removeFromCart();
    await authenticatedInventoryPage.assertCartBadgeCount(0);

    await productDetailsPage.backToProducts();
    await authenticatedInventoryPage.assertLoaded();
  });
});

