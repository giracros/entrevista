import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { ShippingData } from '../fixtures/testData';

/**
 * Shipping Page Object
 * Handles shipping information form
 */
export class ShippingPage extends BasePage {
  // Locators
  private readonly emailInput: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly addressInput: Locator;
  private readonly cityInput: Locator;
  private readonly stateInput: Locator;
  private readonly zipInput: Locator;
  private readonly countryInput: Locator;
  private readonly continueButton: Locator;
  private readonly nextButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('input[type="email"], input[name="email"]').first();
    this.firstNameInput = page.locator('input[name*="first"], input[name*="firstName"]').first();
    this.lastNameInput = page.locator('input[name*="last"], input[name*="lastName"]').first();
    this.addressInput = page.locator('input[name*="address"], input[name*="street"]').first();
    this.cityInput = page.locator('input[name*="city"]').first();
    this.stateInput = page
      .locator('input[name*="state"], input[name*="province"], select[name*="state"]')
      .first();
    this.zipInput = page
      .locator('input[name*="zip"], input[name*="postal"], input[name*="postcode"]')
      .first();
    this.countryInput = page.locator('input[name*="country"], select[name*="country"]').first();
    this.continueButton = page
      .locator('button, a')
      .filter({ hasText: /continue/i })
      .first();
    this.nextButton = page.locator('button, a').filter({ hasText: /next/i }).first();
  }

  /**
   * Fill shipping information
   */
  async fillShippingInfo(data: ShippingData): Promise<void> {
    console.log('📦 Filling shipping information');

    await this.fillInput(this.emailInput, data.email);
    await this.fillInput(this.firstNameInput, data.firstName);
    await this.fillInput(this.lastNameInput, data.lastName);
    await this.fillInput(this.addressInput, data.address);
    await this.fillInput(this.cityInput, data.city);
    await this.fillInput(this.stateInput, data.state);
    await this.fillInput(this.zipInput, data.zip);

    if (data.country) {
      await this.fillInput(this.countryInput, data.country);
    }

    await this.wait(500);
    await this.takeScreenshot('05-shipping-info-filled');
    console.log('✓ Shipping information filled');
  }

  /**
   * Continue to next step
   */
  async continueToPayment(): Promise<void> {
    console.log('➡️ Continuing to payment');
    const button = (await this.isElementVisible(this.continueButton))
      ? this.continueButton
      : this.nextButton;

    if (await this.isElementVisible(button)) {
      await this.click(button);
      await this.wait(2000);
      console.log('✓ Continuing to payment');
    } else {
      // Try alternative selectors
      const altButton = this.page
        .locator('button, a')
        .filter({ hasText: /submit|save|proceed|go/i })
        .first();
      const altVisible = await this.isElementVisible(altButton);
      if (altVisible) {
        await this.click(altButton);
        await this.wait(2000);
        console.log('✓ Alternative continue button clicked');
      } else {
        console.warn('Continue/Next button not found, attempting to navigate');
      }
    }
  }

  /**
   * Verify we're on shipping page
   */
  async verifyShippingPage(): Promise<boolean> {
    return await this.isElementVisible(this.emailInput);
  }
}
