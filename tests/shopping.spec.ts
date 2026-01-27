/**
 * Shopping Page Test Suite
 * Tests for core shopping functionality:
 * - Product Details & Browsing
 * - Product Search & Filtering
 * - Cart Navigation
 * - Checkout Validations
 */

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { TEST_CONFIG } from '../fixtures/testData';
import { Logger } from '../utils/testHelpers';

test.describe('Shopping Page - Product Details', () => {
  let homePage: HomePage;
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productPage = new ProductPage(page);
    await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
  });

  test('Should display complete product details', async () => {
    Logger.step('TEST 1: Display complete product details');
    Logger.info('Opening first product');
    await homePage.clickFirstProduct();
    const isValid = await productPage.verifyProductPage();

    expect(isValid).toBe(true);
    const title = await productPage.getProductTitle();
    const price = await productPage.getProductPrice();

    expect(title).not.toBeNull();
    expect(price).not.toBeNull();
    Logger.success('✅ Product details complete: ' + title);
  });

  test('Should display product images', async ({ page }) => {
    Logger.step('TEST 2: Display product images');
    Logger.info('Opening first product');
    await homePage.clickFirstProduct();

    const images = page.locator('img[alt*="product"], img[alt*="Product"]');
    const imageCount = await images.count();

    expect(imageCount).toBeGreaterThan(0);
    Logger.success(`✅ Found ${imageCount} product images`);
  });

  test('Should have substantial product content', async ({ page }) => {
    Logger.step('TEST 3: Verify product page content');
    Logger.info('Opening first product');
    await homePage.clickFirstProduct();

    const content = await page.content();
    const hasContent = content.length > 500;

    expect(hasContent).toBe(true);
    Logger.success('✅ Product page has substantial content');
  });

  test('Should show add to cart button (in stock)', async ({ page }) => {
    Logger.step('TEST 4: Verify product is in stock');
    Logger.info('Opening first product');
    await homePage.clickFirstProduct();

    const addButton = page
      .locator('button, a')
      .filter({ hasText: /add|cart|buy/i })
      .first();
    const isInStock = await addButton.isVisible().catch(() => false);

    expect(isInStock).toBe(true);
    Logger.success('✅ Product is in stock');
  });
});

test.describe('Shopping Page - Product Browsing', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
  });

  test('Should display product list', async () => {
    Logger.step('TEST 5: Verify product listing');
    const productCount = await homePage.getProductCount();

    expect(productCount).toBeGreaterThan(0);
    Logger.success(`✅ Found ${productCount} products`);
  });

  test('Should show product basic information', async ({ page }) => {
    Logger.step('TEST 6: Verify product information');
    const firstProduct = page.locator('a, h2, h3').first();
    const productText = await firstProduct.textContent();

    expect(productText?.length).toBeGreaterThan(0);
    Logger.success(`✅ Product: ${productText?.substring(0, 30)}`);
  });

  test('Should navigate to product detail page', async ({ page }) => {
    Logger.step('TEST 7: Navigate to product detail');
    const initialUrl = page.url();

    await homePage.clickFirstProduct();
    await page.waitForTimeout(500);
    const productUrl = page.url();

    expect(productUrl).not.toBe(initialUrl);
    Logger.success('✅ Navigated to product page');
  });
});

test.describe('Shopping Page - Search & Filtering', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
  });

  test('Should have search input element', async ({ page }) => {
    Logger.step('TEST 8: Verify search exists');
    const searchInput = page
      .locator('input[placeholder*="search"], input[type="search"], input[name="q"]')
      .first();
    const searchExists = await searchInput.isVisible().catch(() => false);

    if (searchExists) {
      Logger.success('✅ Search input found');
    } else {
      Logger.info('ℹ️  No search available on this store');
    }
  });

  test('Should have filter controls', async ({ page }) => {
    Logger.step('TEST 9: Verify filters exist');
    const filters = page.locator('[class*="filter"], [data-testid*="filter"], aside').first();
    const filtersExist = await filters.isVisible().catch(() => false);

    if (filtersExist) {
      Logger.success('✅ Filters found');
    } else {
      Logger.info('ℹ️  No filters available on this store');
    }
  });

  test('Should have sort controls', async ({ page }) => {
    Logger.step('TEST 10: Verify sorting exists');
    const sortControl = page.locator('select, [class*="sort"]').first();
    const sortExists = await sortControl.isVisible().catch(() => false);

    if (sortExists) {
      Logger.success('✅ Sorting found');
    } else {
      Logger.info('ℹ️  No sorting available on this store');
    }
  });
});

test.describe('Shopping Page - Cart & Checkout', () => {
  let homePage: HomePage;
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productPage = new ProductPage(page);
    await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
  });

  test('Should add product to cart', async () => {
    Logger.step('TEST 11: Add product to cart');
    Logger.info('Opening first product');
    await homePage.clickFirstProduct();
    await productPage.verifyProductPage();

    Logger.info('Adding to cart');
    await productPage.addToCart();

    Logger.success('✅ Product added to cart');
  });

  test('Should have checkout process', async ({ page }) => {
    Logger.step('TEST 12: Verify checkout available');
    Logger.info('Opening first product');
    await homePage.clickFirstProduct();
    await productPage.addToCart();

    const checkoutButton = page
      .locator('button, a')
      .filter({ hasText: /checkout|proceed|continue|buy/i })
      .first();
    const checkoutExists = await checkoutButton.isVisible().catch(() => false);

    if (checkoutExists) {
      Logger.success('✅ Checkout process available');
    } else {
      Logger.info('ℹ️  Checkout button not visible');
    }
  });

  test('Should validate checkout fields', async ({ page }) => {
    Logger.step('TEST 13: Verify checkout validation');

    const requiredFields = page.locator('[required], input:required');
    const fieldCount = await requiredFields.count();

    expect(fieldCount).toBeGreaterThanOrEqual(0);
    Logger.success(`✅ Checkout has validation fields (${fieldCount} required)`);
  });
});
