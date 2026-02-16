import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';

// Test: Login with extended timeout
test.setTimeout(90000);

test('Login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await page.waitForLoadState('domcontentloaded');
  
  await expect(await loginPage.verifyUsernameFieldVisible()).toBeTruthy();
  await loginPage.fillUsername('Admin');
  await page.waitForTimeout(500);
  
  await loginPage.fillPassword('admin123');
  await page.waitForTimeout(500);
  
  await expect(await loginPage.verifyLoginButtonVisible()).toBeTruthy();
  await loginPage.clickLogin();
  await page.waitForLoadState('domcontentloaded');
});
