export class LogoutPage {
  constructor(page) {
    this.page = page;
  }

  async clickUserProfile() {
    await this.page.waitForLoadState('domcontentloaded');
    const profileImg = this.page.locator('img[alt="profile picture"]').first();
    await profileImg.waitFor({ state: 'visible', timeout: 15000 });
    await profileImg.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }

  async verifyUserProfileVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    const profileImg = this.page.locator('img[alt="profile picture"]').first();
    await profileImg.waitFor({ state: 'visible', timeout: 15000 });
    return await profileImg.isVisible();
  }

  async clickUserName() {
    await this.page.waitForLoadState('domcontentloaded');
    const menu = this.page.getByRole('menu');
    const menuItems = menu.locator('[role="listitem"]');
    const lastItem = menuItems.last();
    await lastItem.waitFor({ state: 'visible', timeout: 15000 });
    await lastItem.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }

  async verifyProfileNameVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    const menu = this.page.getByRole('menu');
    const menuItems = menu.locator('[role="listitem"]');
    const lastItem = menuItems.last();
    await lastItem.waitFor({ state: 'visible', timeout: 15000 });
    return await lastItem.isVisible();
  }

  async clickProfileName() {
    await this.page.waitForLoadState('domcontentloaded');
    const menu = this.page.getByRole('menu');
    const menuItems = menu.locator('[role="listitem"]');
    const lastItem = menuItems.last();
    await lastItem.waitFor({ state: 'visible', timeout: 15000 });
    await lastItem.click({ timeout: 30000 });
    await this.page.waitForTimeout(500);
  }

  async clickLogout() {
    await this.page.waitForLoadState('domcontentloaded');

    // Wait for dropdown menu to be visible and stable
    const menuItem = this.page.getByRole('menuitem', { name: 'Logout' });
    await menuItem.waitFor({ state: 'visible', timeout: 15000 });

    // Wait for dropdown animation to complete
    await this.page.waitForTimeout(300);

    // Click Logout and wait for navigation
    await Promise.all([
      this.page.waitForURL(/auth\/login/, { timeout: 30000 }),
      menuItem.click({ timeout: 30000 })
    ]);
  }

  async logout() {
    // Click profile dropdown
    await this.page.getByRole('img', { name: 'profile picture' }).click();

    // Click logout and wait for navigation
    await this.clickLogout();
  }



}








