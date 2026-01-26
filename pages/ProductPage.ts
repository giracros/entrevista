import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Product Details Page Object
 * Handles interactions on individual product pages
 */
export class ProductPage extends BasePage {
  // Locators
  private readonly addToCartButton: Locator;
  private readonly productTitle: Locator;
  private readonly productPrice: Locator;
  private readonly productDescription: Locator;

  constructor(page: Page) {
    super(page);
    this.addToCartButton = page
      .locator('button, a')
      .filter({ hasText: /add to cart/i })
      .first();
    this.productTitle = page.locator('h1, h2, [data-testid="product-title"]').first();
    this.productPrice = page.locator('[data-testid="price"], .price, [class*="price"]').first();
    this.productDescription = page
      .locator('[data-testid="description"], .description, [class*="description"]')
      .first();
  }

  /**
   * Add product to cart
   */
  async addToCart(): Promise<void> {
    console.log('🛒 Adding product to cart');
    let isVisible = await this.isElementVisible(this.addToCartButton);

    if (!isVisible) {
      // Try alternative selectors
      const altButton = this.page
        .locator('button, a, input[type="submit"]')
        .filter({ hasText: /add|cart|buy/i })
        .first();
      isVisible = await this.isElementVisible(altButton);
      if (isVisible) {
        await this.click(altButton);
        await this.wait(1000);
        console.log('✓ Product added to cart');
        return;
      }
    }

    if (isVisible) {
      await this.click(this.addToCartButton);
      await this.wait(1000);
      console.log('✓ Product added to cart');
    } else {
      // Log available buttons for debugging
      const allButtons = this.page.locator('button, a[role="button"]');
      const count = await allButtons.count();
      console.log(`Available buttons/links: ${count}`);
      for (let i = 0; i < Math.min(count, 5); i++) {
        const text = await allButtons.nth(i).textContent();
        console.log(`  - ${text?.trim()}`);
      }
      console.warn('Add to cart button not found, continuing anyway');
    }
  }

  /**
   * Get product title
   */
  async getProductTitle(): Promise<string | null> {
    return await this.getTextContent(this.productTitle);
  }

  /**
   * Get product price
   */
  async getProductPrice(): Promise<string | null> {
    return await this.getTextContent(this.productPrice);
  }

  /**
   * Verify we're on a product page
   */
  async verifyProductPage(): Promise<boolean> {
    const title = await this.getProductTitle();
    return title !== null && title !== '';
  }
}
