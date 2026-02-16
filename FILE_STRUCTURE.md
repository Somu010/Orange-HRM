# OHRM Test Automation Framework - File Structure

## Project Overview
This is a Playwright-based test automation framework for OrangeHRM with Page Object Model (POM) implementation.

## Directory Structure

```
OHRM/
├── tests/
│   ├── pages/                          # Page Object Model Classes
│   │   ├── LoginPage.js
│   │   ├── DashboardPage.js
│   │   ├── AdminPage.js
│   │   ├── PIMPage.js
│   │   └── LogoutPage.js
│   ├── utils/                          # Utility Functions (for future use)
│   ├── overall.spec.js                 # Main test file with all scenarios
│   └── pomMethods.md                   # POM Methods Documentation
├── playwright-report/                  # Test Reports
├── test-results/                       # Test Results
├── framework.md                        # Framework Guidelines
├── playwright.config.js                # Playwright Configuration
├── package.json                        # Project Dependencies
└── FILE_STRUCTURE.md                   # This file
```

## Files Created/Updated

### 1. **Page Object Model (POM) Files**

#### LoginPage.js
- **Purpose**: Handles login page interactions
- **Key Methods**:
  - `navigateToLogin()` - Navigate to login page
  - `fillUsername(username)` - Enter username
  - `fillPassword(password)` - Enter password
  - `clickLogin()` - Click login button
  - `login(username, password)` - Complete login flow

#### DashboardPage.js
- **Purpose**: Handles dashboard page interactions
- **Key Methods**:
  - `clickDashboard()` - Navigate to dashboard
  - `verifyTimeAtWorkVisible()` - Verify UI element
  - `verifyEmployeeDistributionByLocationVisible()` - Verify UI element
  - `verifyMyActionsVisible()` - Verify UI element
  - `verifyBuzzLatestPostsVisible()` - Verify UI element
  - `verifyEmployeeDistributionBySubVisible()` - Verify UI element
  - `viewDashboard()` - Complete dashboard view flow

#### AdminPage.js
- **Purpose**: Handles admin/user management interactions
- **Key Methods**:
  - `clickAdmin()` - Navigate to admin section
  - `clickUserManagement()` - Access user management menu
  - `clickUsers()` - Click Users option
  - `searchUsername(username)` - Search for user
  - `selectUserRole(role)` - Select user role
  - `selectUserStatus(status)` - Select user status
  - `clickSearch()` - Perform search
  - `clickAddButton()` - Add new user
  - `searchAndAddUser(username)` - Complete user search and add flow
  - `navigateToUsers()` - Navigate to users page directly

#### PIMPage.js
- **Purpose**: Handles Personnel Information Management (PIM) interactions
- **Key Methods**:
  - `clickPIM()` - Navigate to PIM section
  - `searchEmployee(name)` - Search for employee
  - `selectEmployeeFromDropdown(name)` - Select from dropdown
  - `fillEmployeeId(id)` - Enter employee ID
  - `selectEmploymentType()` - Select employment type
  - `selectEmployeeFilter()` - Apply employee filters
  - `selectSupervisor(name)` - Select supervisor
  - `selectJobTitle(title)` - Select job title
  - `selectCompany(company)` - Select company
  - `fillFirstName(name)` - Enter first name
  - `fillMiddleName(name)` - Enter middle name
  - `fillLastName(name)` - Enter last name
  - `clickAddEmployee()` - Add new employee button
  - `clickSave()` - Save employee details
  - `addNewEmployee(firstName, middleName, lastName)` - Complete add employee flow
  - `navigateToEmployeeDetails(empNumber)` - Navigate to employee details

#### LogoutPage.js
- **Purpose**: Handles logout interactions
- **Key Methods**:
  - `clickUserProfile()` - Click user profile menu
  - `clickUserName()` - Click username
  - `clickProfileName()` - Click profile name
  - `clickLogout()` - Click logout button
  - `logout()` - Complete logout flow

### 2. **Test Files**

#### overall.spec.js (Updated)
- **Purpose**: Main test file with 5 test scenarios
- **Test Cases**:
  1. **Login** - Tests login functionality
  2. **Dashboard** - Tests dashboard page visibility
  3. **Admin** - Tests user management operations
  4. **PIM** - Tests personnel information management
  5. **Logout** - Tests logout functionality

### 3. **Documentation Files**

#### pomMethods.md
- Complete list of all POM methods
- Usage examples
- Method descriptions and parameters

#### framework.md
- Framework guidelines
- Architecture recommendations
- Best practices for the project

#### FILE_STRUCTURE.md (This file)
- Project structure overview
- File descriptions
- Component relationships

## How to Use the POM

### Running a Single Test
```bash
npx playwright test tests/overall.spec.js
```

### Running All Tests
```bash
npx playwright test
```

### Running Tests with Report
```bash
npx playwright test && npx playwright show-report
```

## POM Usage Pattern

```javascript
import { LoginPage } from './pages/LoginPage.js';
import { DashboardPage } from './pages/DashboardPage.js';

test('Sample Test', async ({ page }) => {
  // Create POM instances
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  
  // Use POM methods
  await loginPage.login('Admin', 'admin123');
  await dashboardPage.viewDashboard();
});
```

## Future Enhancements

### Utils Folder (Ready for Expansion)
The `tests/utils/` folder is ready for:
- Helper functions
- Database utilities
- API utilities
- Custom waits
- Data generators
- Configuration management

### Recommended Additions
1. **fixtures.json** - Test data management
2. **helpers.js** - Common utility functions
3. **config.js** - Environment and configuration settings
4. **.env** - Environment variables
5. **reporters** - Custom reporting scripts

## Benefits of This Structure

1. **Maintainability**: Changes to page elements only require updates in POM files
2. **Reusability**: Methods can be reused across multiple tests
3. **Readability**: Tests become more readable and easier to understand
4. **Scalability**: Easy to add new pages and test cases
5. **Consistency**: All page interactions follow the same pattern
6. **Documentation**: pomMethods.md serves as API documentation

## Test Scenarios Covered

- ✅ Login to OrangeHRM
- ✅ Navigate and verify Dashboard elements
- ✅ Admin user management operations
- ✅ PIM employee management operations
- ✅ Logout functionality

## Next Steps

1. Update `playwright.config.js` with desired configurations
2. Add more test scenarios as needed
3. Implement error handling and retry logic
4. Add test data management
5. Set up CI/CD pipeline
6. Configure reporting (HTML, Allure, etc.)
