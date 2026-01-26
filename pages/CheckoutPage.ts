import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Checkout Page Object
 * Handles the checkout flow including guest checkout option
 */
export class CheckoutPage extends BasePage {
  // Locators
  private readonly guestCheckoutButton: Locator;
  private readonly loginForm: Locator;
  private readonly signupForm: Locator;

  constructor(page: Page) {
    super(page);
    this.guestCheckoutButton = page
      .locator('button, a')
      .filter({ hasText: /guest|without|skip/i })
      .first();
    this.loginForm = page.locator('form, [data-testid="login-form"]').first();
    this.signupForm = page.locator('form, [data-testid="signup-form"]').first();
  }

  /**
   * Skip registration and proceed as guest
   */
  async proceedAsGuest(): Promise<void> {
    console.log('👤 Proceeding as guest');
    const guestVisible = await this.isElementVisible(this.guestCheckoutButton);

    await this.takeScreenshot('04-checkout-page');

    if (guestVisible) {
      await this.click(this.guestCheckoutButton);
      await this.wait(2000);
      console.log('✓ Guest checkout selected');
    } else {
      console.log('ℹ️ No guest option visible, continuing...');
    }
  }

  /**
   * Verify we're on checkout page
   */
  async verifyCheckoutPage(): Promise<boolean> {
    const url = this.getURL();
    return url.includes('checkout') || url.includes('cart');
  }
}
