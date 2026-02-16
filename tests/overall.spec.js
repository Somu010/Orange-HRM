/**
 * OHRM Test Suite - Individual Test Files
 * 
 * This file serves as a reference. Individual test files are now split as follows:
 * 
 * 1. Login.spec.js          - Login test scenario
 * 2. Dashboard.spec.js      - Dashboard test scenario
 * 3. Admin.spec.js          - Admin/User Management test scenario
 * 4. PIM.spec.js            - Personnel Information Management test scenario
 * 5. Logout.spec.js         - Logout test scenario
 * 
 * To run all tests:
 *   npx playwright test tests/
 * 
 * To run a specific test file:
 *   npx playwright test tests/Login.spec.js
 *   npx playwright test tests/Dashboard.spec.js
 *   npx playwright test tests/Admin.spec.js
 *   npx playwright test tests/PIM.spec.js
 *   npx playwright test tests/Logout.spec.js
 * 
 * To run a specific test by name:
 *   npx playwright test -g "Login"
 *   npx playwright test -g "Dashboard"
 *   npx playwright test -g "Admin"
 *   npx playwright test -g "PIM"
 *   npx playwright test -g "Logout"
 * 
 * Run with browser visible:
 *   npx playwright test --headed
 * 
 * Generate HTML report:
 *   npx playwright test && npx playwright show-report
 */
