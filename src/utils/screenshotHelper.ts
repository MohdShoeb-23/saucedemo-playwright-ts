import { Locator, Page, test } from '@playwright/test';

/**
 * Captures a full-page or element screenshot and attaches it directly
 * to the Playwright HTML report so reviewers can inspect evidence per step.
 */
export async function attachPageScreenshot(
  page: Page,
  title: string,
  options?: { fullPage?: boolean; mask?: Locator[] }
): Promise<Buffer> {
  const buffer = await page.screenshot({
    fullPage: options?.fullPage ?? true,
    mask: options?.mask,
  });

  await test.info().attach(title, {
    body: buffer,
    contentType: 'image/png',
  });

  return buffer;
}

export async function attachElementScreenshot(
  locator: Locator,
  title: string
): Promise<Buffer> {
  const buffer = await locator.screenshot();

  await test.info().attach(title, {
    body: buffer,
    contentType: 'image/png',
  });

  return buffer;
}

