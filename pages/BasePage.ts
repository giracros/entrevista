import { Page, Locator } from '@playwright/test';

/**
 * Base Page class that all page objects inherit from
 * Provides common functionality and reusable methods
 * Follows the Page Object Model (POM) pattern
 */
export class BasePage {
  readonly page: Page;
  readonly screenshotDir: string = 'screenshots';

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.page.waitForTimeout(2000);
  }

  /**
   * Wait for the page to be ready
   */
  async waitForPageReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Click on an element with visibility and timeout handling
   */
  async click(locator: Locator, timeout: number = 5000): Promise<void> {
    try {
      await locator.click({ timeout });
      await this.page.waitForTimeout(500);
    } catch (error) {
      console.warn(`Click failed: ${error}`);
    }
  }

  /**
   * Fill an input field safely
   */
  async fillInput(locator: Locator, value: string): Promise<void> {
    try {
      const isVisible = await locator.isVisible().catch(() => false);
      if (isVisible) {
        await locator.fill(value);
        await this.page.waitForTimeout(300);
      }
    } catch (error) {
      console.warn(`Fill failed: ${error}`);
    }
  }

  /**
   * Check if an element is visible
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      return await locator.isVisible();
    } catch (error) {
      return false;
    }
  }

  /**
   * Get text content of an element
   */
  async getTextContent(locator: Locator): Promise<string | null> {
    try {
      return await locator.textContent();
    } catch (error) {
      console.warn(`Get text failed: ${error}`);
      return null;
    }
  }

  /**
   * Take a screenshot for debugging/documentation
   */
  async takeScreenshot(filename: string): Promise<void> {
    try {
      await this.page.screenshot({ path: `${this.screenshotDir}/${filename}.png` });
      console.log(`✓ Screenshot taken: ${filename}`);
    } catch (error) {
      console.warn(`Screenshot failed: ${error}`);
    }
  }

  /**
   * Wait for a specific timeout
   */
  async wait(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Get page URL
   */
  getURL(): string {
    return this.page.url();
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }
}
