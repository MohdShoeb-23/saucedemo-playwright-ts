import { ERROR_MESSAGES, USERS } from '../src/data/testData';
import { test } from '../src/fixtures/pageFixtures';

test.describe('Authentication @auth', () => {
  test('should login successfully with valid standard user credentials @smoke', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.open();
    await loginPage.captureScreenshot('login-page');
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.assertLoaded();
    await inventoryPage.captureScreenshot('inventory-after-login');
  });

  test('should show error for locked out user @regression', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
    await loginPage.assertErrorMessage(ERROR_MESSAGES.lockedOut);
    await loginPage.captureScreenshot('locked-out-error');
  });

  test('should show error for invalid credentials and allow dismissing banner @regression', async ({
    loginPage,
  }) => {
    await loginPage.open();
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    await loginPage.assertErrorMessage(ERROR_MESSAGES.invalidCredentials);
    await loginPage.dismissErrorBanner();
  });

  test('should validate required username when submitting empty form @regression', async ({
    loginPage,
  }) => {
    await loginPage.open();
    await loginPage.submitEmptyForm();
    await loginPage.assertErrorMessage(ERROR_MESSAGES.usernameRequired);
  });

  test('should validate required password when only username is entered @regression', async ({
    loginPage,
  }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard.username, '');
    await loginPage.assertErrorMessage(ERROR_MESSAGES.passwordRequired);
  });

  test('should logout successfully via sidebar burger menu @smoke', async ({
    authenticatedInventoryPage,
    loginPage,
  }) => {
    await authenticatedInventoryPage.logout();
    await loginPage.assertOnLoginPage();
    await loginPage.assertUrlContains(/saucedemo\.com\/?$/);
  });

  test('should redirect unauthenticated user attempting to open inventory directly @regression', async ({
    inventoryPage,
    loginPage,
  }) => {
    await inventoryPage.goto('/inventory.html');
    await loginPage.assertOnLoginPage();
    await loginPage.assertErrorMessage(ERROR_MESSAGES.authRequiredInventory);
  });
});

