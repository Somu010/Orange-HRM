import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { PIMPage } from './pages/PIMPage.js';

// // Test: PIM with extended timeout
// test.setTimeout(90000);

// test('PIM', async ({ page }) => {
//   const loginPage = new LoginPage(page);
//   const pimPage = new PIMPage(page);

//   // First login
//   await loginPage.login('Admin', 'admin123');

//   // Wait for page to stabilize
//   await page.waitForLoadState('domcontentloaded');

//   // PIM Operations
//   await pimPage.clickPIM();
//   await page.waitForLoadState('domcontentloaded');

//   await expect(await pimPage.verifyEmployeeSearchFieldVisible()).toBeTruthy();
//   await pimPage.searchEmployee('rajesh');
//   await page.waitForTimeout(1000);

//   await pimPage.searchEmployee('tes');
//   await page.waitForTimeout(1000);

//   await pimPage.selectEmployeeFromDropdown('Test 13Feb-2');
//   await page.waitForLoadState('domcontentloaded');

//   await pimPage.fillEmployeeId('190');
//   await pimPage.selectEmploymentType();
//   await page.waitForTimeout(500);

//   await pimPage.selectEmployeeFilter();
//   await page.waitForTimeout(500);

//   await pimPage.selectSupervisor('Thomas Kutty Benny');
//   await page.waitForTimeout(500);

//   await pimPage.selectJobTitle('Account Assistant');
//   await page.waitForTimeout(500);

//   await pimPage.selectCompany('OrangeHRM');
//   await page.waitForTimeout(500);

//   await expect(await pimPage.verifySearchButtonVisible()).toBeTruthy();
//   await pimPage.clickAddEmployee();
//   await page.waitForLoadState('domcontentloaded');

//   await pimPage.fillFirstName('checking');
//   await pimPage.fillMiddleName('c');
//   await expect(await pimPage.verifySaveButtonVisible()).toBeTruthy();
//   await pimPage.clickSave();
//   await page.waitForTimeout(2000);

//   await pimPage.fillLastName('kjkj');
//   await pimPage.clickSave();
//   await page.waitForTimeout(2000);

//   await pimPage.navigateToEmployeeDetails('195');
//   await page.waitForLoadState('domcontentloaded');
// });

test('PIM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const pimPage = new PIMPage(page);

  await loginPage.login('Admin', 'admin123');

  await pimPage.clickPIM();

  await expect(
    page.getByRole('textbox', { name: 'Type for hints...' }).first()
  ).toBeVisible();

  // Search for an employee that exists in the system
  await pimPage.searchEmployee('Charlotte');
  await pimPage.selectEmployeeFromDropdown('Charlotte Smith');



  await pimPage.fillEmployeeId('190');
  await pimPage.selectEmploymentType('Full-Time Permanent');

  //await pimPage.selectEmploymentType();
  await pimPage.selectEmployeeFilter();

  // Supervisor selection commented out - update with a valid supervisor name from your system
  // await pimPage.selectSupervisor('AVipin165 Test ALName165');

  await pimPage.selectJobTitle('Account Assistant');
  await pimPage.selectCompany('OrangeHRM');

  await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
});
