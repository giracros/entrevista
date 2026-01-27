import { test } from '@playwright/test';
import { AboutUsPage } from '../pages/page_about_us';

// declare module '../pages/page_about_us'; // Commented out due to invalid module name in augmentation

test('Verify About Us page', async ({ page }) => {
  const aboutUsPage = new AboutUsPage(page);

  await aboutUsPage.navigateToHome();
  await aboutUsPage.openAboutUs();
  await aboutUsPage.expectAboutUsContent();
});
