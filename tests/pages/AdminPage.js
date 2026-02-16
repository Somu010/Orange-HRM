export class AdminPage {
  constructor(page) {
    this.page = page;
    this.adminLink = page.getByRole('link', { name: 'Admin' });
  }

  async clickAdmin() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.adminLink.waitFor({ state: 'visible', timeout: 15000 });
    await this.adminLink.click({ timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyUserManagementVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    const userManagement = this.page.getByLabel('Topbar Menu').getByText('User Management');
    await userManagement.waitFor({ state: 'visible', timeout: 15000 });
    return await userManagement.isVisible();
  }

  async clickUserManagement() {
    await this.page.waitForLoadState('domcontentloaded');
    const element = this.page.getByRole('listitem').filter({ hasText: 'User Management' }).locator('i');
    await element.waitFor({ state: 'visible', timeout: 15000 });
    await element.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }

  async clickUsers() {
    await this.page.waitForLoadState('domcontentloaded');
    const element = this.page.getByRole('listitem').filter({ hasText: /^Users$/ });
    await element.waitFor({ state: 'visible', timeout: 15000 });
    await element.click({ timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async searchUsername(username) {
    await this.page.waitForLoadState('domcontentloaded');
    const searchField = this.page.getByRole('textbox').nth(1);
    await searchField.waitFor({ state: 'visible', timeout: 15000 });
    await searchField.click({ timeout: 30000 });
    await searchField.fill(username);
    await this.page.waitForTimeout(500);
  }

  async selectUserRole(role) {
    await this.page.waitForLoadState('domcontentloaded');
    const roleHintField = this.page.getByRole('textbox', { name: 'Type for hints...' });
    await roleHintField.waitFor({ state: 'visible', timeout: 15000 });
    await roleHintField.click({ timeout: 30000 });
    await roleHintField.fill(role);
    await this.page.waitForTimeout(500);
  }

  async selectUserStatus(status) {
    await this.page.waitForLoadState('domcontentloaded');
    const dropdown = this.page.locator('div:nth-child(4) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon');
    await dropdown.waitFor({ state: 'visible', timeout: 15000 });
    await dropdown.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
    const option = this.page.getByRole('listbox').getByText(status);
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

  async clickSearch() {
    await this.page.waitForLoadState('domcontentloaded');
    const button = this.page.getByRole('button', { name: 'Search' });
    await button.waitFor({ state: 'visible', timeout: 15000 });
    await button.click({ timeout: 30000 });
    await this.page.waitForTimeout(1000);
  }

  async clickAddButton() {
    await this.page.waitForLoadState('domcontentloaded');
    const button = this.page.getByRole('button', { name: ' Add' });
    await button.waitFor({ state: 'visible', timeout: 15000 });
    await button.click({ timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async searchAndAddUser(username) {
    await this.clickAdmin();
    await this.verifyUserManagementVisible();
    await this.clickUserManagement();
    await this.clickUsers();
    await this.searchUsername(username);
    await this.selectUserRole('user');
    await this.selectUserStatus('Enabled');
    await this.clickSearch();
    await this.clickSearch();
    await this.clickAddButton();
  }

  async navigateToUsers() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers', { waitUntil: 'domcontentloaded', timeout: 90000 });
  }
}
