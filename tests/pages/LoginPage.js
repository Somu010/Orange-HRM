export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameField = page.getByRole('textbox', { name: 'Username' });
    this.passwordField = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  }

  async navigateToLogin() {
    await this.page.goto(this.loginUrl, { waitUntil: 'domcontentloaded', timeout: 90000 });
  }

  async verifyUsernameFieldVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.usernameField.waitFor({ state: 'visible', timeout: 15000 });
    return await this.usernameField.isVisible();
  }

  async fillUsername(username) {
    await this.page.waitForLoadState('domcontentloaded');
    await this.usernameField.waitFor({ state: 'visible', timeout: 15000 });
    await this.usernameField.click({ timeout: 30000 });
    await this.usernameField.fill(username);
    await this.page.waitForTimeout(300);
  }

  async fillPassword(password) {
    await this.page.waitForLoadState('domcontentloaded');
    await this.passwordField.waitFor({ state: 'visible', timeout: 15000 });
    await this.passwordField.click({ timeout: 30000 });
    await this.passwordField.fill(password);
    await this.page.waitForTimeout(300);
  }

  async verifyLoginButtonVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.loginButton.waitFor({ state: 'visible', timeout: 15000 });
    return await this.loginButton.isVisible();
  }

  async clickLogin() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.loginButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.loginButton.click({ timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async login(username, password) {
    await this.navigateToLogin();
    await this.page.waitForTimeout(500);
    await this.fillUsername(username);
    await this.page.waitForTimeout(500);
    await this.fillPassword(password);
    await this.page.waitForTimeout(500);
    await this.clickLogin();
    await this.page.waitForLoadState('domcontentloaded');
  }
}
