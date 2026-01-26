/**
 * Test utilities and helpers
 * DRY principle: Common functions used across multiple tests
 */

import { Page, expect } from '@playwright/test';

/**
 * Logger utility for consistent logging across tests
 */
export class Logger {
  static step(message: string): void {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`📌 ${message}`);
    console.log(`${'='.repeat(50)}`);
  }

  static info(message: string): void {
    console.log(`ℹ️  ${message}`);
  }

  static success(message: string): void {
    console.log(`✅ ${message}`);
  }

  static error(message: string): void {
    console.error(`❌ ${message}`);
  }

  static warning(message: string): void {
    console.warn(`⚠️  ${message}`);
  }
}

/**
 * Wait utility for various wait conditions
 */
export class WaitHelper {
  /**
   * Wait for a specific time in milliseconds
   */
  static async delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Wait for a page element to be ready
   */
  static async pageReady(page: Page, timeout: number = 5000): Promise<void> {
    await page.waitForLoadState('domcontentloaded', { timeout });
  }
}

/**
 * Assertion helper for common test assertions
 */
export class AssertionHelper {
  /**
   * Assert that a string is not empty
   */
  static assertNotEmpty(value: string | null, message: string): void {
    expect(value).toBeTruthy();
    expect((value as string).length).toBeGreaterThan(0);
    Logger.success(message);
  }

  /**
   * Assert that a URL contains a specific string
   */
  static assertUrlContains(url: string, expectedText: string, message: string): void {
    expect(url).toContain(expectedText);
    Logger.success(message);
  }

  /**
   * Assert that values are equal
   */
  static assertEqual<T>(actual: T, expected: T, message: string): void {
    expect(actual).toBe(expected);
    Logger.success(message);
  }
}

/**
 * Data utility for test data manipulation
 */
export class DataHelper {
  /**
   * Generate a random email for testing
   */
  static generateRandomEmail(): string {
    const timestamp = Date.now();
    return `test${timestamp}@example.com`;
  }

  /**
   * Generate a random order number format
   */
  static generateOrderNumber(): string {
    return `ORD-${Date.now()}`;
  }

  /**
   * Format card number (mask except last 4 digits)
   */
  static maskCardNumber(cardNumber: string): string {
    const lastFour = cardNumber.slice(-4);
    return `****-****-****-${lastFour}`;
  }
}

/**
 * Screenshot utility for organized screenshot management
 */
export class ScreenshotHelper {
  static getScreenshotPath(name: string): string {
    return `screenshots/${name}.png`;
  }

  static getTimestampedScreenshotName(baseName: string): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    return `${baseName}-${timestamp}`;
  }
}
