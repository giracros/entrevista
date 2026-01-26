/**
 * EXAMPLE TEST FILE
 *
 * Este archivo muestra cómo crear diferentes tipos de tests
 * usando el framework establecido.
 *
 * Borrar este archivo en producción - es solo para referencia.
 */

import { test, expect } from '@playwright/test';
import { PurchaseService } from '../services/PurchaseService';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { DEFAULT_TEST_USER, TEST_USERS, TEST_CONFIG } from '../fixtures/testData';
import { Logger, AssertionHelper, DataHelper } from '../utils/testHelpers';

test.describe('Example Tests - Complete Purchase Flow', () => {
  /**
   * EXAMPLE 1: Complete purchase flow using PurchaseService
   * Best for: Testing the entire purchase workflow
   * Pros: Clean, simple, orchestrated flow
   * Cons: Less granular control
   */
  test('Example 1: Complete purchase with default user', async ({ page }) => {
    Logger.step('EXAMPLE 1: Complete Purchase Flow');

    const purchaseService = new PurchaseService(page);

    // Execute complete flow
    await purchaseService.executePurchaseFlow(
      TEST_CONFIG.BASE_URL,
      DEFAULT_TEST_USER.shipping,
      DEFAULT_TEST_USER.payment,
    );

    // Verify success
    const confirmationPage = purchaseService.getConfirmationPage();
    const isSuccessful = await confirmationPage.verifyPurchaseSuccess();
    expect(isSuccessful).toBe(true);

    Logger.success('Example 1 completed');
  });

  /**
   * EXAMPLE 2: Complete purchase with alternative user data
   * Best for: Testing with different user scenarios
   * Pros: Reusable user data, multiple scenarios
   * Cons: Still uses orchestrated service
   */
  test('Example 2: Complete purchase with California user', async ({ page }) => {
    Logger.step('EXAMPLE 2: Purchase with Alternative User Data');

    const purchaseService = new PurchaseService(page);

    // Use alternative user data
    await purchaseService.executePurchaseFlow(
      TEST_CONFIG.BASE_URL,
      TEST_USERS.CALIFORNIA.shipping,
      TEST_USERS.CALIFORNIA.payment,
    );

    const confirmationPage = purchaseService.getConfirmationPage();
    const isSuccessful = await confirmationPage.verifyPurchaseSuccess();
    expect(isSuccessful).toBe(true);

    Logger.success('Example 2 completed');
  });

  /**
   * EXAMPLE 3: Custom purchase flow with granular control
   * Best for: Testing specific parts of the flow
   * Pros: Full control, can skip/modify steps
   * Cons: More verbose
   */
  test('Example 3: Custom purchase flow with manual steps', async ({ page }) => {
    Logger.step('EXAMPLE 3: Custom Purchase Flow with Granular Control');

    // Use individual page objects for more control
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    // Step 1: Navigate and verify
    Logger.info('Step 1: Navigate to home');
    await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
    const isValid = await homePage.verifyHomePage();
    AssertionHelper.assertEqual(isValid, true, 'Home page verified');

    // Step 2: Select product
    Logger.info('Step 2: Select product');
    await homePage.clickFirstProduct();
    const productValid = await productPage.verifyProductPage();
    AssertionHelper.assertEqual(productValid, true, 'Product page verified');

    // Step 3: Add to cart
    Logger.info('Step 3: Add to cart');
    const title = await productPage.getProductTitle();
    Logger.info(`Adding product: ${title}`);
    await productPage.addToCart();

    // Step 4: Verify cart
    Logger.info('Step 4: Verify cart');
    await cartPage.navigateToCart();
    const itemCount = await cartPage.getCartItemCount();
    Logger.info(`Cart has ${itemCount} items`);
    expect(itemCount).toBeGreaterThan(0);

    Logger.success('Example 3 completed');
  });
});

test.describe('Example Tests - Individual Page Tests', () => {
  /**
   * EXAMPLE 4: Test individual page functionality
   * Best for: Unit testing individual pages
   * Pros: Isolated, fast, easy to understand
   * Cons: Doesn't test full flow
   */
  test('Example 4: Home page product verification', async ({ page }) => {
    Logger.step('EXAMPLE 4: Home Page Product Verification');

    const homePage = new HomePage(page);

    Logger.info('Navigating to home page');
    await homePage.navigateToHome(TEST_CONFIG.BASE_URL);

    Logger.info('Getting product count');
    const productCount = await homePage.getProductCount();

    Logger.info(`Found ${productCount} products`);
    AssertionHelper.assertEqual(productCount > 0, true, `Page contains ${productCount} products`);

    Logger.success('Example 4 completed');
  });

  /**
   * EXAMPLE 5: Test page element interactions
   * Best for: Testing UI interactions without full flow
   * Pros: Focused, can test edge cases
   * Cons: Limited scope
   */
  test('Example 5: Product page information extraction', async ({ page }) => {
    Logger.step('EXAMPLE 5: Extract Product Information');

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    Logger.info('Navigating to first product');
    await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
    await homePage.clickFirstProduct();

    Logger.info('Extracting product information');
    const title = await productPage.getProductTitle();
    const price = await productPage.getProductPrice();

    Logger.info(`Title: ${title}`);
    Logger.info(`Price: ${price}`);

    AssertionHelper.assertNotEmpty(title as string, 'Product has title');

    Logger.success('Example 5 completed');
  });
});

test.describe('Example Tests - Data Generation', () => {
  /**
   * EXAMPLE 6: Using generated test data
   * Best for: Tests requiring dynamic data
   * Pros: Unique data each run, prevents duplicates
   * Cons: May need cleanup
   */
  test('Example 6: Purchase with generated email', async ({ page }) => {
    Logger.step('EXAMPLE 6: Purchase with Generated Email');

    const purchaseService = new PurchaseService(page);

    // Generate random email
    const randomEmail = DataHelper.generateRandomEmail();
    Logger.info(`Using email: ${randomEmail}`);

    const customUser = {
      shipping: {
        ...DEFAULT_TEST_USER.shipping,
        email: randomEmail, // Use generated email
      },
      payment: DEFAULT_TEST_USER.payment,
    };

    await purchaseService.executePurchaseFlow(
      TEST_CONFIG.BASE_URL,
      customUser.shipping,
      customUser.payment,
    );

    Logger.success('Example 6 completed');
  });

  /**
   * EXAMPLE 7: Testing with multiple data scenarios
   * Best for: Parameterized testing
   * Pros: Test multiple scenarios efficiently
   * Cons: Can be complex
   */
  test('Example 7: Verify product count consistency', async ({ page }) => {
    Logger.step('EXAMPLE 7: Product Count Consistency Test');

    const homePage = new HomePage(page);

    // Test data
    const testRuns = 2;
    let previousCount = 0;

    for (let i = 0; i < testRuns; i++) {
      Logger.info(`Run ${i + 1}: Navigating to home page`);
      await homePage.navigateToHome(TEST_CONFIG.BASE_URL);

      const count = await homePage.getProductCount();
      Logger.info(`Run ${i + 1}: Found ${count} products`);

      if (i === 0) {
        previousCount = count;
      } else {
        AssertionHelper.assertEqual(
          count,
          previousCount,
          `Product count consistent across runs (${count} items)`,
        );
      }
    }

    Logger.success('Example 7 completed');
  });
});

test.describe('Example Tests - Helper Utilities', () => {
  /**
   * EXAMPLE 8: Using various helper utilities
   * Best for: Demonstrating available utilities
   * Pros: Consistent logging, better assertions
   * Cons: None
   */
  test('Example 8: Demonstrate logger and helpers', async () => {
    Logger.step('EXAMPLE 8: Logger and Helper Utilities');

    Logger.info('This is an info message');
    Logger.warning('This is a warning message');
    Logger.success('This is a success message');

    const email = DataHelper.generateRandomEmail();
    Logger.info(`Generated email: ${email}`);

    const cardMasked = DataHelper.maskCardNumber('4242424242424242');
    Logger.info(`Masked card: ${cardMasked}`);

    const orderNum = DataHelper.generateOrderNumber();
    Logger.info(`Generated order number: ${orderNum}`);

    // Assertions using helpers
    AssertionHelper.assertEqual(email.includes('@example.com'), true, 'Email format is correct');

    Logger.success('Example 8 completed');
  });
});
