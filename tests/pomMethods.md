# POM Methods List

This document lists all the Page Object Model (POM) methods available in the test framework.

## LoginPage

- **navigateToLogin()** - Navigate to login page
- **verifyUsernameFieldVisible()** - Verify username field is visible
- **fillUsername(username)** - Fill username field
- **fillPassword(password)** - Fill password field
- **verifyLoginButtonVisible()** - Verify login button is visible
- **clickLogin()** - Click login button
- **login(username, password)** - Complete login flow

## DashboardPage

- **clickDashboard()** - Click dashboard link
- **verifyTimeAtWorkVisible()** - Verify 'Time at Work' element is visible
- **verifyEmployeeDistributionByLocationVisible()** - Verify 'Employee Distribution by Location' is visible
- **verifyMyActionsVisible()** - Verify 'My Actions' element is visible
- **verifyBuzzLatestPostsVisible()** - Verify 'Buzz Latest Posts' element is visible
- **verifyEmployeeDistributionBySubVisible()** - Verify 'Employee Distribution by Sub' element is visible
- **verifyAllDashboardElements()** - Verify all dashboard elements are visible
- **viewDashboard()** - Complete dashboard view flow

## AdminPage

- **clickAdmin()** - Click admin link
- **verifyUserManagementVisible()** - Verify user management menu is visible
- **clickUserManagement()** - Click user management menu
- **clickUsers()** - Click users option
- **searchUsername(username)** - Search for username
- **selectUserRole(role)** - Select user role
- **selectUserStatus(status)** - Select user status (Enabled/Disabled)
- **clickSearch()** - Click search button
- **clickAddButton()** - Click add user button
- **searchAndAddUser(username)** - Complete search and add user flow
- **navigateToUsers()** - Navigate directly to users page

## PIMPage

- **clickPIM()** - Click PIM link
- **verifyEmployeeSearchFieldVisible()** - Verify employee search field is visible
- **searchEmployee(employeeName)** - Search for employee by name
- **selectEmployeeFromDropdown(employeeName)** - Select employee from dropdown
- **fillEmployeeId(id)** - Fill employee ID field
- **selectEmploymentType()** - Select full-time permanent employment type
- **selectEmployeeFilter()** - Select employee filter (Current and Past Employees)
- **selectSupervisor(supervisorName)** - Select supervisor
- **selectJobTitle(jobTitle)** - Select job title
- **selectCompany(company)** - Select company
- **verifySearchButtonVisible()** - Verify search button is visible
- **clickAddEmployee()** - Click add employee button
- **fillFirstName(firstName)** - Fill employee first name
- **fillMiddleName(middleName)** - Fill employee middle name
- **fillLastName(lastName)** - Fill employee last name
- **verifySaveButtonVisible()** - Verify save button is visible
- **clickSave()** - Click save button
- **addNewEmployee(firstName, middleName, lastName)** - Complete add new employee flow
- **navigateToEmployeeDetails(empNumber)** - Navigate to employee details page

## LogoutPage

- **clickUserProfile()** - Click user profile menu
- **verifyUserProfileVisible()** - Verify user profile text is visible
- **clickUserName()** - Click on user name
- **verifyProfileNameVisible()** - Verify profile name is visible
- **clickProfileName()** - Click on profile name
- **clickLogout()** - Click logout button
- **logout()** - Complete logout flow

## Usage Example

```javascript
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { AdminPage } from './pages/AdminPage.js';
import { PIMPage } from './pages/PIMPage.js';
import { LogoutPage } from './pages/LogoutPage.js';

test('Complete OrangeHRM Flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const adminPage = new AdminPage(page);
  const pimPage = new PIMPage(page);
  const logoutPage = new LogoutPage(page);

  // Login
  await loginPage.login('Admin', 'admin123');
  
  // View Dashboard
  await dashboardPage.viewDashboard();
  
  // Admin Operations
  await adminPage.searchAndAddUser('somu');
  
  // PIM Operations
  await pimPage.addNewEmployee('checking', 'c', 'kjkj');
  
  // Logout
  await logoutPage.logout();
});
```
