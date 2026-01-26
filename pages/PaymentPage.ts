import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { PaymentData } from '../fixtures/testData';

/**
 * Payment Page Object
 * Handles payment information form
 */
export class PaymentPage extends BasePage {
  // Locators
  private readonly cardNumberInput: Locator;
  private readonly expiryInput: Locator;
  private readonly cvcInput: Locator;
  private readonly cardholderInput: Locator;
  private readonly zipInput: Locator;
  private readonly completeButton: Locator;
  private readonly payButton: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cardNumberInput = page
      .locator('input[name*="card"], input[name*="number"], input[placeholder*="card"]')
      .first();
    this.expiryInput = page
      .locator('input[name*="expiry"], input[name*="exp"], input[placeholder*="MM/YY"]')
      .first();
    this.cvcInput = page
      .locator('input[name*="cvc"], input[name*="cvv"], input[placeholder*="CVC"]')
      .first();
    this.cardholderInput = page.locator('input[name*="cardholder"], input[name*="name"]').first();
    this.zipInput = page.locator('input[name*="zip"], input[name*="postal"]').first();
    this.completeButton = page
      .locator('button, a')
      .filter({ hasText: /complete/i })
      .first();
    this.payButton = page
      .locator('button, a')
      .filter({ hasText: /pay|payment/i })
      .first();
    this.submitButton = page
      .locator('button, a')
      .filter({ hasText: /submit|place order/i })
      .first();
  }

  /**
   * Fill payment information
   */
  async fillPaymentInfo(data: PaymentData): Promise<void> {
    console.log('💳 Filling payment information');

    await this.fillInput(this.cardNumberInput, data.cardNumber);
    await this.fillInput(this.expiryInput, data.expiry);
    await this.fillInput(this.cvcInput, data.cvc);

    if (data.cardholderName) {
      await this.fillInput(this.cardholderInput, data.cardholderName);
    }

    if (data.billingZip) {
      await this.fillInput(this.zipInput, data.billingZip);
    }

    await this.wait(500);
    await this.takeScreenshot('06-payment-info-filled');
    console.log('✓ Payment information filled');
  }

  /**
   * Complete the purchase
   */
  async completePurchase(): Promise<void> {
    console.log('🎉 Completing purchase');

    let button = this.completeButton;
    let isVisible = await this.isElementVisible(button);

    if (!isVisible) {
      button = this.payButton;
      isVisible = await this.isElementVisible(button);
    }

    if (!isVisible) {
      button = this.submitButton;
      isVisible = await this.isElementVisible(button);
    }

    if (isVisible) {
      await this.click(button);
      await this.wait(3000);
      console.log('✓ Purchase completed');
    } else {
      // Try alternative selectors
      const altButton = this.page
        .locator('button, a, input[type="submit"]')
        .filter({ hasText: /confirm|finish|order|buy|charge/i })
        .first();
      const altVisible = await this.isElementVisible(altButton);
      if (altVisible) {
        await this.click(altButton);
        await this.wait(3000);
        console.log('✓ Alternative complete button clicked');
      } else {
        console.warn('Complete/Pay button not found, purchase may not be finalized');
      }
    }
  }

  /**
   * Verify we're on payment page
   */
  async verifyPaymentPage(): Promise<boolean> {
    return (
      (await this.isElementVisible(this.cardNumberInput)) ||
      (await this.isElementVisible(this.expiryInput))
    );
  }
}
