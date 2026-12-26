import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorBanner: Locator;
  readonly errorCloseButton: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorBanner = page.locator('[data-test="error"]');
    this.errorCloseButton = page.locator('[data-test="error-button"]');
    this.logo = page.locator('.login_logo');
  }

  async open(): Promise<void> {
    await this.goto('/');
    await test.step('LoginPage.assertLoaded()', async () => {
      await expect(this.logo).toHaveText('Swag Labs');
      await expect(this.loginButton).toBeVisible();
    });
  }

  async login(username: string, password: string): Promise<void> {
    await test.step(`LoginPage.login("${username}")`, async () => {
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    });
  }

  async submitEmptyForm(): Promise<void> {
    await test.step('LoginPage.submitEmptyForm()', async () => {
      await this.loginButton.click();
    });
  }

  async assertErrorMessage(expectedMessage: string): Promise<void> {
    await test.step(`LoginPage.assertErrorMessage("${expectedMessage}")`, async () => {
      await expect(this.errorBanner).toBeVisible();
      await expect(this.errorBanner).toHaveText(expectedMessage);
    });
  }

  async dismissErrorBanner(): Promise<void> {
    await test.step('LoginPage.dismissErrorBanner()', async () => {
      await this.errorCloseButton.click();
      await expect(this.errorBanner).toBeHidden();
    });
  }

  async assertOnLoginPage(): Promise<void> {
    await test.step('LoginPage.assertOnLoginPage()', async () => {
      await expect(this.loginButton).toBeVisible();
      await expect(this.usernameInput).toBeVisible();
    });
  }
}

