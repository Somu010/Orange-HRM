import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { DashboardPage } from './pages/DashboardPage.js';

// Test: Dashboard with extended timeout
test.setTimeout(90000);

test('Dashboard', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  
  // First login
  await loginPage.login('Admin', 'admin123');
  await page.waitForLoadState('domcontentloaded');
  
  // View Dashboard
  await dashboardPage.clickDashboard();
  await page.waitForLoadState('domcontentloaded');
  
  await expect(await dashboardPage.verifyTimeAtWorkVisible()).toBeTruthy();
  await expect(await dashboardPage.verifyEmployeeDistributionByLocationVisible()).toBeTruthy();
  await expect(await dashboardPage.verifyMyActionsVisible()).toBeTruthy();
  await expect(await dashboardPage.verifyBuzzLatestPostsVisible()).toBeTruthy();
  await expect(await dashboardPage.verifyEmployeeDistributionBySubVisible()).toBeTruthy();
});
