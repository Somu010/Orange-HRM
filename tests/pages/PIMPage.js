import { expect } from '@playwright/test';

export class PIMPage {
  constructor(page) {
    this.page = page;
    this.pimLink = page.getByRole('link', { name: 'PIM' });
  }

  async clickPIM() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.pimLink.waitFor({ state: 'visible', timeout: 15000 });
    await this.pimLink.click({ timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyEmployeeSearchFieldVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    const searchField = this.page.getByRole('textbox', { name: 'Type for hints...' }).first();
    await searchField.waitFor({ state: 'visible', timeout: 15000 });
    return await searchField.isVisible();
  }

  async searchEmployee(employeeName) {
    await this.page.waitForLoadState('domcontentloaded');
    const searchField = this.page.getByRole('textbox', { name: 'Type for hints...' }).first();
    await searchField.waitFor({ state: 'visible', timeout: 15000 });
    await searchField.click();
    await searchField.fill(employeeName);
    await this.page.waitForTimeout(500);
  }

  async selectEmployeeFromDropdown(employeeName) {
    await this.page.waitForLoadState('domcontentloaded');

    // Wait for the listbox to appear
    const listbox = this.page.getByRole('listbox');
    await listbox.waitFor({ state: 'visible', timeout: 15000 });

    // Select the option using role-based selector for better reliability
    const option = this.page.getByRole('option', { name: employeeName });
    await option.waitFor({ state: 'visible', timeout: 15000 });
    await option.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }

  async fillEmployeeId(id) {
    await this.page.waitForLoadState('domcontentloaded');
    const idField = this.page.getByRole('textbox').nth(2);
    await idField.waitFor({ state: 'visible', timeout: 15000 });
    await idField.click({ timeout: 30000 });
    await idField.fill(id);
    await this.page.waitForTimeout(300);
  }

  // async selectEmploymentType() {
  //   await this.page.waitForLoadState('domcontentloaded');
  //   const dropdown = this.page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first();
  //   await dropdown.waitFor({ state: 'visible', timeout: 15000 });
  //   await dropdown.click({ timeout: 30000 });
  //   await this.page.waitForTimeout(500);
  //   const option = this.page.getByRole('listbox').getByText('Full-Time Permanent');
  //   await option.waitFor({ state: 'visible', timeout: 15000 });
  //   await option.click({ timeout: 30000 });
  //   await this.page.waitForTimeout(500);
  // }
  async selectEmploymentType(status = 'Full-Time Permanent') {
    // Click Employment Status dropdown
    const dropdown = this.page.locator('.oxd-select-text').nth(0);
    await dropdown.click();

    // Select option from opened list
    await this.page.getByRole('option', { name: status }).click();
  }

  //   async selectEmploymentType(status) {
  //   const container = this.page.locator('label:has-text("Employment Status")').locator('..');
  //   await container.locator('.oxd-select-text').click();
  //   await this.page.getByRole('option', { name: status }).click();
  // }


  async selectEmployeeFilter() {
    await this.page.waitForLoadState('domcontentloaded');
    const option1 = this.page.getByRole('listbox').getByText('Current Employees Only');
    await option1.waitFor({ state: 'visible', timeout: 15000 });
    await option1.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
    const option2 = this.page.getByRole('listbox').getByText('Current and Past Employees');
    await option2.waitFor({ state: 'visible', timeout: 15000 });
    await option2.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }
  async selectEmployeeFilter() {
    const dropdown = this.page.locator('.oxd-select-text').nth(1);
    await dropdown.click();

    const listbox = this.page.getByRole('listbox');
    await expect(listbox).toBeVisible();

    await listbox
      .getByRole('option', { name: 'Current and Past Employees' })
      .click();
  }


  async selectSupervisor(supervisorName) {
    await this.page.waitForLoadState('domcontentloaded');
    const supervisorField = this.page.getByRole('textbox', { name: 'Type for hints...' }).nth(1);
    await supervisorField.waitFor({ state: 'visible', timeout: 15000 });
    await supervisorField.click({ timeout: 30000 });

    // Type the full supervisor name to get better autocomplete results
    await supervisorField.fill(supervisorName);
    await this.page.waitForTimeout(1000); // Increased wait for autocomplete to populate

    // Wait for the listbox to appear
    const listbox = this.page.getByRole('listbox');
    await listbox.waitFor({ state: 'visible', timeout: 15000 });

    // Check if "No Records Found" appears
    const noRecordsOption = this.page.getByRole('option', { name: 'No Records Found' });
    const noRecordsExists = await noRecordsOption.isVisible().catch(() => false);

    if (noRecordsExists) {
      console.log(`Supervisor "${supervisorName}" not found in the system. Skipping selection.`);
      // Clear the field and return
      await supervisorField.clear();
      return;
    }

    // Select the option if it exists
    const option = this.page.getByRole('option', { name: supervisorName });
    await option.waitFor({ state: 'visible', timeout: 15000 });
    await option.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }

  async selectJobTitle(jobTitle) {
    await this.page.waitForLoadState('domcontentloaded');
    const dropdown = this.page.locator('div:nth-child(6) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon');
    await dropdown.waitFor({ state: 'visible', timeout: 15000 });
    await dropdown.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
    const option = this.page.getByRole('listbox').getByText(jobTitle);
    await option.waitFor({ state: 'visible', timeout: 15000 });
    await option.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }

  async selectCompany(company) {
    await this.page.waitForLoadState('domcontentloaded');
    const dropdown = this.page.locator('div:nth-child(7) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon');
    await dropdown.waitFor({ state: 'visible', timeout: 15000 });
    await dropdown.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
    const option = this.page.getByRole('listbox').getByText(company, { exact: true });
    await option.waitFor({ state: 'visible', timeout: 15000 });
    await option.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }

  async verifySearchButtonVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    const button = this.page.getByRole('button', { name: 'Search' });
    await button.waitFor({ state: 'visible', timeout: 15000 });
    return await button.isVisible();
  }

  async clickAddEmployee() {
    await this.page.waitForLoadState('domcontentloaded');
    const button = this.page.getByRole('button', { name: ' Add' });
    await button.waitFor({ state: 'visible', timeout: 15000 });
    await button.click({ timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async fillFirstName(firstName) {
    await this.page.waitForLoadState('domcontentloaded');
    const field = this.page.getByRole('textbox', { name: 'First Name' });
    await field.waitFor({ state: 'visible', timeout: 15000 });
    await field.click({ timeout: 30000 });
    await field.fill(firstName);
    await this.page.waitForTimeout(300);
  }

  async fillMiddleName(middleName) {
    await this.page.waitForLoadState('domcontentloaded');
    const field = this.page.getByRole('textbox', { name: 'Middle Name' });
    await field.waitFor({ state: 'visible', timeout: 15000 });
    await field.click({ timeout: 30000 });
    await field.fill(middleName);
    await this.page.waitForTimeout(300);
  }

  async fillLastName(lastName) {
    await this.page.waitForLoadState('domcontentloaded');
    const field = this.page.getByRole('textbox', { name: 'Last Name' });
    await field.waitFor({ state: 'visible', timeout: 15000 });
    await field.click({ timeout: 30000 });
    await field.fill(lastName);
    await this.page.waitForTimeout(300);
  }

  async verifySaveButtonVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    const button = this.page.getByRole('button', { name: 'Save' });
    await button.waitFor({ state: 'visible', timeout: 15000 });
    return await button.isVisible();
  }

  async clickSave() {
    const button = this.page.getByRole('button', { name: 'Save' });
    await button.waitFor({ state: 'visible', timeout: 10000 });
    await button.click({ timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(1000);
  }

  async addNewEmployee(firstName, middleName, lastName) {
    await this.clickPIM();
    await this.verifyEmployeeSearchFieldVisible();
    await this.clickAddEmployee();
    await this.fillFirstName(firstName);
    await this.fillMiddleName(middleName);
    await this.verifySaveButtonVisible();
    await this.clickSave();
    await this.fillLastName(lastName);
    await this.clickSave();
  }

  async navigateToEmployeeDetails(empNumber) {
    await this.page.goto(`https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/${empNumber}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
  }
}
