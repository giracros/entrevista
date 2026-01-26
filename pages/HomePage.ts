import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Home Page Object
 * Handles all interactions on the home/products page
 */
export class HomePage extends BasePage {
  // Locators
  private readonly productLinks: Locator;
  private readonly productItems: Locator;

  constructor(page: Page) {
    super(page);
    this.productLinks = page.locator('a[href*="/products/"]');
    this.productItems = page.locator(
      '[data-testid="product-item"], .product-card, a[href*="/products/"]',
    );
  }

  /**
   * Navigate to the home page
   */
  async navigateToHome(url: string): Promise<void> {
    console.log('📍 Navigating to home page');
    await this.goto(url);
    await this.takeScreenshot('01-home-page');
  }

  /**
   * Get the number of products available
   */
  async getProductCount(): Promise<number> {
    return await this.productLinks.count();
  }

  /**
   * Get a specific product by index
   */
  getProductByIndex(index: number): Locator {
    return this.productLinks.nth(index);
  }

  /**
   * Click on the first product
   */
  async clickFirstProduct(): Promise<void> {
    console.log('🛍️ Clicking on first product');
    const productCount = await this.getProductCount();
    console.log(`Found ${productCount} products`);

    if (productCount > 0) {
      await this.click(this.productLinks.first());
      await this.wait(2000);
      await this.takeScreenshot('02-product-page');
    } else {
      throw new Error('No products found on the home page');
    }
  }

  /**
   * Verify we're on the home page
   */
  async verifyHomePage(): Promise<boolean> {
    const productCount = await this.getProductCount();
    return productCount > 0;
  }
}
