import { PRODUCTS, SOCIAL_LINKS } from '../src/data/testData';
import { expect, test } from '../src/fixtures/pageFixtures';
import { CartPage } from '../src/pages/CartPage';

test.describe('Multiple Tabs & Window Handling @tabs', () => {
  test('should open footer social links in new browser tabs and return focus @smoke', async ({
    authenticatedInventoryPage,
    context,
    page,
  }) => {
    // Intercept external third-party origins so CI never flakes on social login walls/rate limits
    // while still opening a real new browser tab and verifying the exact target URL.
    await context.route(/^https?:\/\/(?!www\.saucedemo\.com)/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: `<html><title>External Stub</title><body><h1>${route.request().url()}</h1></body></html>`,
      });
    });

    await authenticatedInventoryPage.footer.assertVisible();

    for (const social of SOCIAL_LINKS) {
      const childTab = await authenticatedInventoryPage.footer.openSocialLinkInNewTab(social.key);
      expect(context.pages().length).toBe(2);
      await expect(childTab).toHaveURL(social.expectedHostPattern);

      await childTab.close();
      expect(context.pages().length).toBe(1);

      await page.bringToFront();
      await authenticatedInventoryPage.assertLoaded();
    }
  });

  test('should share authenticated session and cart state across two tabs @regression', async ({
    authenticatedInventoryPage,
    context,
  }) => {
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack.name);
    await authenticatedInventoryPage.assertCartBadgeCount(1);

    const secondTab = await context.newPage();
    const secondTabCartPage = new CartPage(secondTab);

    await secondTabCartPage.goto('/cart.html');
    await secondTabCartPage.assertLoaded();
    await secondTabCartPage.assertItems([PRODUCTS.backpack.name]);
    await secondTabCartPage.captureScreenshot('second-tab-cart-synced');

    expect(context.pages().length).toBe(2);
    await secondTab.close();
    expect(context.pages().length).toBe(1);
  });
});

