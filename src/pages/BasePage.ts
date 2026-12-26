import { expect, Locator, Page, test } from '@playwright/test';
import { attachElementScreenshot, attachPageScreenshot } from '../utils/screenshotHelper';

/**
 * BasePage encapsulates common browser actions and report-friendly `test.step`
 * wrappers shared across all Page Objects.
 */
export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected get pageName(): string {
    return this.constructor.name;
  }

  async goto(path: string): Promise<void> {
    await test.step(`${this.pageName}.goto("${path}")`, async () => {
      await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    });
  }

  async assertUrlContains(expectedPath: string | RegExp): Promise<void> {
    await test.step(`${this.pageName}.assertUrlContains(${String(expectedPath)})`, async () => {
      await expect(this.page).toHaveURL(expectedPath);
    });
  }

  async reload(): Promise<void> {
    await test.step(`${this.pageName}.reload()`, async () => {
      await this.page.reload({ waitUntil: 'domcontentloaded' });
    });
  }

  async goBack(): Promise<void> {
    await test.step(`${this.pageName}.goBack()`, async () => {
      await this.page.goBack({ waitUntil: 'domcontentloaded' });
    });
  }

  async goForward(): Promise<void> {
    await test.step(`${this.pageName}.goForward()`, async () => {
      await this.page.goForward({ waitUntil: 'domcontentloaded' });
    });
  }

  async captureScreenshot(
    name: string,
    options?: { fullPage?: boolean; mask?: Locator[] }
  ): Promise<void> {
    await test.step(`${this.pageName}.captureScreenshot("${name}")`, async () => {
      await attachPageScreenshot(this.page, `${this.pageName} - ${name}`, options);
    });
  }

  async captureElementScreenshot(locator: Locator, name: string): Promise<void> {
    await test.step(`${this.pageName}.captureElementScreenshot("${name}")`, async () => {
      await attachElementScreenshot(locator, `${this.pageName} - ${name}`);
    });
  }
}

