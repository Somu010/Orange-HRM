import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { AdminPage } from './pages/AdminPage.js';

// Test: Admin with extended timeout
test.setTimeout(90000);

test('Admin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const adminPage = new AdminPage(page);
  
  // First login
  await loginPage.login('Admin', 'admin123');
  await page.waitForLoadState('domcontentloaded');
  
  // Admin Operations
  await adminPage.clickAdmin();
  await page.waitForLoadState('domcontentloaded');
  
  await expect(await adminPage.verifyUserManagementVisible()).toBeTruthy();
  await adminPage.clickUserManagement();
  await page.waitForTimeout(500);
  
  await adminPage.clickUsers();
  await page.waitForLoadState('domcontentloaded');
  
  await expect(page.getByRole('textbox').nth(1)).toBeVisible();
  await adminPage.searchUsername('somu');
  await page.waitForTimeout(1000);
  
  await adminPage.selectUserRole('user');
  await page.waitForTimeout(500);
  
  await adminPage.selectUserStatus('Enabled');
  await page.waitForTimeout(500);
  
  await expect(await adminPage.verifySearchButtonVisible()).toBeTruthy();
  await adminPage.clickSearch();
  await page.waitForTimeout(1000);
  
  await adminPage.clickSearch();
  await page.waitForTimeout(1000);
  
  await adminPage.clickAddButton();
  await page.waitForLoadState('domcontentloaded');
  
  await adminPage.navigateToUsers();
  await page.waitForLoadState('domcontentloaded');
});
