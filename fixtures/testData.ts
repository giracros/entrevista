/**
 * Test data and fixtures
 * DRY principle: Centralized test data for reuse across multiple tests
 */

export interface ShippingData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country?: string;
  phone?: string;
}

export interface PaymentData {
  cardNumber: string;
  expiry: string;
  cvc: string;
  cardholderName?: string;
  billingZip?: string;
}

export interface TestUser {
  shipping: ShippingData;
  payment: PaymentData;
}

/**
 * Default test user data
 * Can be extended for different test scenarios
 */
export const DEFAULT_TEST_USER: TestUser = {
  shipping: {
    email: 'test@example.com',
    firstName: 'John',
    lastName: 'Doe',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'United States',
    phone: '5551234567',
  },
  payment: {
    cardNumber: '4242424242424242',
    expiry: '12/25',
    cvc: '123',
    cardholderName: 'John Doe',
    billingZip: '10001',
  },
};

/**
 * Alternative test users for different scenarios
 */
export const TEST_USERS = {
  DEFAULT: DEFAULT_TEST_USER,
  CALIFORNIA: {
    shipping: {
      email: 'ca@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      address: '456 Beach Ave',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90001',
      country: 'United States',
    },
    payment: {
      cardNumber: '4242424242424242',
      expiry: '12/26',
      cvc: '456',
      cardholderName: 'Jane Smith',
      billingZip: '90001',
    },
  },
};

/**
 * Configuration for test environments
 */
export const TEST_CONFIG = {
  BASE_URL: 'https://sauce-demo.myshopify.com/',
  TIMEOUT: 30000,
  SCREENSHOT_DIR: 'screenshots',
};
