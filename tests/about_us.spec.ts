import { test } from '@playwright/test';
import { AboutUsPage } from '../pages/page_about_us';

test('Verify About Us page', async ({ page }) => {
  const aboutUsPage = new AboutUsPage(page);

  await aboutUsPage.navigateToHome();
  await aboutUsPage.openAboutUs();
  await aboutUsPage.expectAboutUsContent();
});
