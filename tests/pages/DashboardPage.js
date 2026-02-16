export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
    this.timeAtWorkElement = page.getByText('Time at Work');
    this.employeeDistributionByLocation = page.getByText('Employee Distribution by Location');
    this.myActionsElement = page.getByText('My Actions');
    this.buzzLatestPostsElement = page.getByText('Buzz Latest Posts');
    this.employeeDistributionBySubElement = page.getByText('Employee Distribution by Sub');
  }

  async clickDashboard() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.dashboardLink.waitFor({ state: 'visible', timeout: 15000 });
    await this.dashboardLink.click({ timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyTimeAtWorkVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.timeAtWorkElement.waitFor({ state: 'visible', timeout: 15000 });
    return await this.timeAtWorkElement.isVisible();
  }

  async verifyEmployeeDistributionByLocationVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.employeeDistributionByLocation.waitFor({ state: 'visible', timeout: 15000 });
    return await this.employeeDistributionByLocation.isVisible();
  }

  async verifyMyActionsVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.myActionsElement.waitFor({ state: 'visible', timeout: 15000 });
    return await this.myActionsElement.isVisible();
  }

  async verifyBuzzLatestPostsVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.buzzLatestPostsElement.waitFor({ state: 'visible', timeout: 15000 });
    return await this.buzzLatestPostsElement.isVisible();
  }

  async verifyEmployeeDistributionBySubVisible() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.employeeDistributionBySubElement.waitFor({ state: 'visible', timeout: 15000 });
    return await this.employeeDistributionBySubElement.isVisible();
  }

  async verifyAllDashboardElements() {
    const elements = [
      this.verifyTimeAtWorkVisible(),
      this.verifyEmployeeDistributionByLocationVisible(),
      this.verifyMyActionsVisible(),
      this.verifyBuzzLatestPostsVisible(),
      this.verifyEmployeeDistributionBySubVisible()
    ];
    return Promise.all(elements);
  }

  async viewDashboard() {
    await this.clickDashboard();
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(1000);
    return await this.verifyAllDashboardElements();
  }
}
