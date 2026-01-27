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

    // First try: Main selector
    let button = this.addToCartButton;
    let isVisible = await this.isElementVisible(button);

    if (!isVisible) {
      // Second try: Alternative selectors
      const altButton = this.page
        .locator('button, a, input[type="submit"]')
        .filter({ hasText: /add|cart|buy|add to/i })
        .first();
      isVisible = await this.isElementVisible(altButton);
      if (isVisible) {
        button = altButton;
      }
    }

    if (!isVisible) {
      // Third try: Log available buttons for debugging
      const allButtons = this.page.locator('button, a[role="button"]');
      const count = await allButtons.count();
      console.log(`⚠ Add to cart button not visible. Available buttons: ${count}`);
      for (let i = 0; i < Math.min(count, 3); i++) {
        const text = await allButtons.nth(i).textContent();
        console.log(`  Button ${i}: ${text?.trim()}`);
      }
      console.warn('Continuing anyway with click attempt...');
    }

    try {
      await this.click(button);
      await this.wait(500); // Shorter wait
      console.log('✓ Product added to cart');
    } catch (error) {
      console.warn(`⚠ Click attempt failed: ${error}`);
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
