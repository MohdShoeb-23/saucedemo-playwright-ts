import { expect, Locator, Page, test } from '@playwright/test';

export type SocialPlatform = 'x' | 'facebook' | 'linkedin';

/**
 * Reusable Footer component shared by authenticated SauceDemo pages.
 * Handles social links that open in new browser tabs.
 */
export class FooterComponent {
  readonly page: Page;
  readonly container: Locator;
  readonly copyrightText: Locator;
  private readonly links: Record<SocialPlatform, Locator>;

  constructor(page: Page) {
    this.page = page;
    this.container = page.locator('[data-test="footer"]');
    this.copyrightText = page.locator('[data-test="footer-copy"]');
    this.links = {
      x: this.container.getByRole('link', { name: /^(X|Twitter)$/i }),
      facebook: this.container.getByRole('link', { name: 'Facebook' }),
      linkedin: this.container.getByRole('link', { name: 'LinkedIn' }),
    };
  }

  async assertVisible(): Promise<void> {
    await test.step('FooterComponent.assertVisible()', async () => {
      await expect(this.container).toBeVisible();
      await expect(this.copyrightText).toContainText('Sauce Labs');
    });
  }

  /**
   * Clicks a footer social icon and captures the newly opened browser tab (`Page`).
   */
  async openSocialLinkInNewTab(platform: SocialPlatform): Promise<Page> {
    return await test.step(`FooterComponent.openSocialLinkInNewTab("${platform}")`, async () => {
      const link = this.links[platform];
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('target', '_blank');

      const [newTab] = await Promise.all([
        this.page.context().waitForEvent('page'),
        link.click(),
      ]);

      await newTab.waitForLoadState('domcontentloaded').catch(() => {
        // External sites may throttle or block headless clients; URL verification still succeeds.
      });

      return newTab;
    });
  }

  async getSocialHref(platform: SocialPlatform): Promise<string | null> {
    return await this.links[platform].getAttribute('href');
  }
}

