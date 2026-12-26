import { PRODUCTS } from '../src/data/testData';
import { expect, test } from '../src/fixtures/pageFixtures';

test.describe('Network, Storage, History & Responsiveness @quality', () => {
  test('should have no console errors or uncaught page errors during core flow @regression', async ({
    authenticatedInventoryPage,
    cartPage,
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (error) => {
      pageErrors.push(error.message);
    });

    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack.name);
    await authenticatedInventoryPage.openCart();
    await cartPage.assertLoaded();
    await cartPage.assertItems([PRODUCTS.backpack.name]);

    expect(consoleErrors, `Unexpected console errors: ${consoleErrors.join('; ')}`).toEqual([]);
    expect(pageErrors, `Unexpected page errors: ${pageErrors.join('; ')}`).toEqual([]);
  });

  test('should store session cookie and cart contents in browser storage @regression', async ({
    authenticatedInventoryPage,
    context,
    page,
  }) => {
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack.name);

    const cookies = await context.cookies();
    const sessionCookie = cookies.find((cookie) => cookie.name === 'session-username');
    expect(sessionCookie?.value).toBe('standard_user');

    const cartContents = await page.evaluate(() => localStorage.getItem('cart-contents'));
    expect(cartContents).not.toBeNull();
    expect(JSON.parse(cartContents ?? '[]')).toHaveLength(1);
  });

  test('should support browser back and forward navigation cleanly @regression', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    await authenticatedInventoryPage.openCart();
    await cartPage.assertLoaded();

    await cartPage.goBack();
    await authenticatedInventoryPage.assertLoaded();

    await authenticatedInventoryPage.goForward();
    await cartPage.assertLoaded();
  });

  test('should render key elements across desktop, tablet, and mobile viewports @regression', async ({
    authenticatedInventoryPage,
    page,
  }) => {
    const viewports = [
      { label: 'desktop', width: 1280, height: 720 },
      { label: 'tablet', width: 768, height: 1024 },
      { label: 'mobile', width: 390, height: 844 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await authenticatedInventoryPage.assertLoaded();
      await expect(authenticatedInventoryPage.cartLink).toBeVisible();
      await authenticatedInventoryPage.captureScreenshot(`viewport-${vp.label}`);
    }
  });
});

