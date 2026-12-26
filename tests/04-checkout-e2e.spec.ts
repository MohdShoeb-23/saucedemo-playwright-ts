import { CHECKOUT_INFO, ERROR_MESSAGES, PRODUCTS } from '../src/data/testData';
import { test } from '../src/fixtures/pageFixtures';

test.describe('Checkout End-to-End Flow @checkout', () => {
  test('should complete full purchase flow and validate price calculation @smoke', async ({
    authenticatedInventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const selectedProducts = [PRODUCTS.backpack, PRODUCTS.bikeLight];
    const expectedSubtotal = selectedProducts.reduce((sum, item) => sum + item.price, 0);

    for (const product of selectedProducts) {
      await authenticatedInventoryPage.addProductToCart(product.name);
    }

    await authenticatedInventoryPage.openCart();
    await cartPage.assertLoaded();
    await cartPage.assertItems(selectedProducts.map((p) => p.name));
    await cartPage.proceedToCheckout();

    await checkoutPage.assertStepOneLoaded();
    await checkoutPage.fillCustomerInfo(CHECKOUT_INFO);
    await checkoutPage.continue();

    await checkoutPage.assertStepTwoLoaded();
    await checkoutPage.assertPriceBreakdown(expectedSubtotal);
    await checkoutPage.captureScreenshot('checkout-overview');

    await checkoutPage.finishOrder();
    await checkoutPage.assertOrderComplete();
    await checkoutPage.captureScreenshot('order-confirmation');

    await checkoutPage.backHome();
    await authenticatedInventoryPage.assertLoaded();
    await authenticatedInventoryPage.assertCartBadgeCount(0);
  });

  test('should enforce required field validation on checkout step one @regression', async ({
    authenticatedInventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack.name);
    await authenticatedInventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.assertStepOneLoaded();

    // Missing First Name
    await checkoutPage.continue();
    await checkoutPage.assertValidationError(ERROR_MESSAGES.firstNameRequired);

    // Missing Last Name
    await checkoutPage.fillCustomerInfo({ firstName: CHECKOUT_INFO.firstName });
    await checkoutPage.continue();
    await checkoutPage.assertValidationError(ERROR_MESSAGES.lastNameRequired);

    // Missing Postal Code
    await checkoutPage.fillCustomerInfo({ lastName: CHECKOUT_INFO.lastName });
    await checkoutPage.continue();
    await checkoutPage.assertValidationError(ERROR_MESSAGES.postalCodeRequired);

    // Complete info successfully proceeds to Overview
    await checkoutPage.fillCustomerInfo({ postalCode: CHECKOUT_INFO.postalCode });
    await checkoutPage.continue();
    await checkoutPage.assertStepTwoLoaded();
  });
});

