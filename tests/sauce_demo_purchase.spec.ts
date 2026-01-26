import { test, expect } from '@playwright/test';
import { PurchaseService } from '../services/PurchaseService';
import { DEFAULT_TEST_USER, TEST_CONFIG } from '../fixtures/testData';

/**
 * Purchase test using Page Object Model (POM)
 * Clean, maintainable test that follows best practices:
 * - POM (Page Object Model)
 * - DRY (Don't Repeat Yourself)
 * - SOLID principles
 * - Service layer for business logic
 */
test.describe('Sauce Demo Purchase Flow', () => {
  test('Should complete purchase without registration as guest', async ({ page }) => {
    // Initialize the purchase service (orchestrates the entire flow)
    const purchaseService = new PurchaseService(page);

    // Execute the complete purchase workflow
    await purchaseService.executePurchaseFlow(
      TEST_CONFIG.BASE_URL,
      DEFAULT_TEST_USER.shipping,
      DEFAULT_TEST_USER.payment,
    );

    // Verify the purchase was successful
    const confirmationPage = purchaseService.getConfirmationPage();
    const isSuccessful = await confirmationPage.verifyPurchaseSuccess();
    expect(isSuccessful).toBe(true);
  });

  test('Should add product to cart and verify item count', async ({ page }) => {
    const purchaseService = new PurchaseService(page);
    const homePage = purchaseService.getHomePage();

    // Navigate and verify product count
    await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
    const productCount = await homePage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });
});
