import { PRODUCTS } from '../src/data/testData';
import { test } from '../src/fixtures/pageFixtures';

test.describe('Cart & Interactive Elements @cart', () => {
  test('should add multiple items, update badge count, and remove items from inventory @smoke', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.assertCartBadgeCount(0);

    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack.name);
    await authenticatedInventoryPage.assertCartBadgeCount(1);

    await authenticatedInventoryPage.addProductToCart(PRODUCTS.bikeLight.name);
    await authenticatedInventoryPage.assertCartBadgeCount(2);

    await authenticatedInventoryPage.removeProductFromCart(PRODUCTS.bikeLight.name);
    await authenticatedInventoryPage.assertCartBadgeCount(1);
  });

  test('should manage cart items and continue shopping @regression', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack.name);
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.boltTShirt.name);
    await authenticatedInventoryPage.openCart();

    await cartPage.assertLoaded();
    await cartPage.assertItems([PRODUCTS.backpack.name, PRODUCTS.boltTShirt.name]);
    await cartPage.captureScreenshot('cart-with-two-items');

    await cartPage.removeItem(PRODUCTS.boltTShirt.name);
    await cartPage.assertItems([PRODUCTS.backpack.name]);

    await cartPage.continueShopping();
    await authenticatedInventoryPage.assertLoaded();
    await authenticatedInventoryPage.assertCartBadgeCount(1);
  });

  test('should persist cart items after page reload @regression', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.fleeceJacket.name);
    await authenticatedInventoryPage.assertCartBadgeCount(1);

    await authenticatedInventoryPage.reload();
    await authenticatedInventoryPage.assertLoaded();
    await authenticatedInventoryPage.assertCartBadgeCount(1);

    await authenticatedInventoryPage.openCart();
    await cartPage.assertItems([PRODUCTS.fleeceJacket.name]);
  });

  test('should clear cart badge when Reset App State is clicked @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack.name);
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.bikeLight.name);
    await authenticatedInventoryPage.assertCartBadgeCount(2);

    await authenticatedInventoryPage.resetAppState();
    await authenticatedInventoryPage.assertCartBadgeCount(0);
  });
});

