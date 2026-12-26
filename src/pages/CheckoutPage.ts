import { expect, Locator, Page, test } from '@playwright/test';
import { BasePage } from './BasePage';

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage extends BasePage {
  readonly headerTitle: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorBanner: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.headerTitle = page.locator('[data-test="title"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorBanner = page.locator('[data-test="error"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  private parseAmount(text: string): number {
    const match = text.match(/\$([0-9]+\.[0-9]{2})/);
    if (!match) {
      throw new Error(`Unable to parse currency amount from "${text}"`);
    }
    return parseFloat(match[1]);
  }

  async assertStepOneLoaded(): Promise<void> {
    await test.step('CheckoutPage.assertStepOneLoaded()', async () => {
      await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
      await expect(this.headerTitle).toHaveText('Checkout: Your Information');
    });
  }

  async fillCustomerInfo(info: Partial<CustomerInfo>): Promise<void> {
    await test.step('CheckoutPage.fillCustomerInfo()', async () => {
      if (info.firstName !== undefined) {
        await this.firstNameInput.fill(info.firstName);
      }
      if (info.lastName !== undefined) {
        await this.lastNameInput.fill(info.lastName);
      }
      if (info.postalCode !== undefined) {
        await this.postalCodeInput.fill(info.postalCode);
      }
    });
  }

  async continue(): Promise<void> {
    await test.step('CheckoutPage.continue()', async () => {
      await this.continueButton.click();
    });
  }

  async assertValidationError(expectedMessage: string): Promise<void> {
    await test.step(`CheckoutPage.assertValidationError("${expectedMessage}")`, async () => {
      await expect(this.errorBanner).toBeVisible();
      await expect(this.errorBanner).toHaveText(expectedMessage);
    });
  }

  async assertStepTwoLoaded(): Promise<void> {
    await test.step('CheckoutPage.assertStepTwoLoaded()', async () => {
      await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
      await expect(this.headerTitle).toHaveText('Checkout: Overview');
    });
  }

  async assertPriceBreakdown(expectedSubtotal: number): Promise<void> {
    await test.step(`CheckoutPage.assertPriceBreakdown(subtotal=$${expectedSubtotal.toFixed(2)})`, async () => {
      const subtotalText = (await this.subtotalLabel.textContent()) ?? '';
      const taxText = (await this.taxLabel.textContent()) ?? '';
      const totalText = (await this.totalLabel.textContent()) ?? '';

      const subtotal = this.parseAmount(subtotalText);
      const tax = this.parseAmount(taxText);
      const total = this.parseAmount(totalText);

      expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
      expect(total).toBeCloseTo(subtotal + tax, 2);
    });
  }

  async finishOrder(): Promise<void> {
    await test.step('CheckoutPage.finishOrder()', async () => {
      await this.finishButton.click();
    });
  }

  async assertOrderComplete(): Promise<void> {
    await test.step('CheckoutPage.assertOrderComplete()', async () => {
      await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
      await expect(this.headerTitle).toHaveText('Checkout: Complete!');
      await expect(this.completeHeader).toHaveText('Thank you for your order!');
      await expect(this.completeText).toContainText('dispatched');
    });
  }

  async backHome(): Promise<void> {
    await test.step('CheckoutPage.backHome()', async () => {
      await this.backHomeButton.click();
    });
  }
}

