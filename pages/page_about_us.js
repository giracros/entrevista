const { expect } = require('@playwright/test');
const { aboutUsLocators } = require('../locators/locator_about_us');

const ABOUT_US_TEXT =
  'This is a demo site created for Sauce, an awesome new way to make your Shopify site social. Sauce allows you to let customers to share what they purchase to their friends, and see what their friends have purchased or "wanted" on your store.';

class AboutUsPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToHome() {
    await this.page.goto('https://sauce-demo.myshopify.com/');
  }

  async openAboutUs() {
    await this.page
      .getByRole(aboutUsLocators.aboutUsLink.role, {
        name: aboutUsLocators.aboutUsLink.name,
      })
      .nth(aboutUsLocators.aboutUsLink.nth)
      .click();
  }

  async expectAboutUsContent() {
    await expect(this.page.locator(aboutUsLocators.pageContent)).toContainText(
      ABOUT_US_TEXT,
    );
  }
}

module.exports = { AboutUsPage };