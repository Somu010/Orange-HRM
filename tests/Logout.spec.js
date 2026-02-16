import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { LogoutPage } from './pages/LogoutPage.js';

// Test: Logout with extended timeout
// test.setTimeout(90000);

// test('Logout', async ({ page }) => {
//   const loginPage = new LoginPage(page);
//   const logoutPage = new LogoutPage(page);

//   // First login
//   await loginPage.login('Admin', 'admin123');
//   await page.waitForLoadState('domcontentloaded');

// Logout
// await logoutPage.clickUserProfile();
// await page.waitForTimeout(500);

// await expect(await logoutPage.verifyUserProfileVisible()).toBeTruthy();
// await logoutPage.clickUserName();
// await page.waitForTimeout(500);

// await expect(await logoutPage.verifyProfileNameVisible()).toBeTruthy();
// await logoutPage.clickProfileName();
// await page.waitForTimeout(500);

// await logoutPage.clickLogout();
// await page.waitForLoadState('domcontentloaded');
//});


test('Logout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page);

  // Login first
  await loginPage.login('Admin', 'admin123');

  // Perform logout
  await logoutPage.logout();

  // Assert redirected to login page
  await expect(page).toHaveURL(/auth\/login/);
});


