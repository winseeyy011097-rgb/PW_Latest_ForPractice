import { test, expect } from "../../src/fixtures/pageFixtures";
import { CsvHelper } from "../../src/utils/CsvHelper";
import { JsonHelper } from "../../src/utils/JsonHelper";

// ============================================================================
// TEST SETUP
// ============================================================================

// Navigate to the login page before each test
test.beforeEach(async ({ loginPage }) => {
  await loginPage.goToLoginPage();
});


// ============================================================================
// BASIC LOGIN PAGE TESTS
// ============================================================================

// Verify the login page title
test("Login page title test", async ({ loginPage }) => {
  const pageTitle = await loginPage.getLoginPageTitle();
  expect(pageTitle).toBe("Account Login");
});

// Verify the Forgot Password link is visible
test("Forgot password link visibility", async ({ loginPage }) => {
  await expect(loginPage.forgotPasswordLink).toBeVisible();
});


// ============================================================================
// ENVIRONMENT-BASED TESTING
// Uses credentials configured in the active environment (.env) file
// ============================================================================

// Verify login using environment credentials
test("ENV Login with valid credentials", async ({ loginPage, homePage }) => {
  await loginPage.doLogin(process.env.APPUSERNAME!,process.env.APPPASSWORD!);
  await expect(homePage.logOutLink).toBeVisible();
});

// ============================================================================
// JSON DATA-DRIVEN TESTING
// Each test case uses a dedicated dataset identified by its JSON key
// ============================================================================

// Load login test data from JSON
const loginData = JsonHelper.readJson<
  Record<string, Record<string, string>>
>("src/test-data/ui/loginData.json");

// Verify login with valid credentials
test("JSON Login with valid credentials", async ({ loginPage, homePage }) => {
  await loginPage.doLogin(
    loginData.validLogin.username,
    loginData.validLogin.password
  );
  await expect(homePage.logOutLink).toBeVisible();
});

// Verify login error with an invalid username
test("JSON Login with invalid username", async ({ loginPage }) => {
  await loginPage.doLogin(
    loginData.invalidUsername.username,
    loginData.invalidUsername.password
  );

  await expect(loginPage.invalidLoginError).toBeVisible();
});

// Verify login error with an invalid password
test("JSON Login with invalid password", async ({ loginPage }) => {
  await loginPage.doLogin(
    loginData.invalidPassword.username,
    loginData.invalidPassword.password
  );

  await expect(loginPage.invalidLoginError).toBeVisible();
});


// ============================================================================
// CSV DATA-DRIVEN TESTING
// Generates independent tests using datasets filtered by scenario
// ============================================================================

// Load all login test data from CSV
const testDataCsv = CsvHelper.readCsv("src/test-data/ui/loginData.csv");

// Filter datasets by scenario
const invalidUsernameData = testDataCsv.filter(
  (row) => row.scenario === "invalidUsername"
);

const invalidPasswordData = testDataCsv.filter(
  (row) => row.scenario === "invalidPassword"
);

// Scenario 1: Verify invalid username combinations
for (const row of invalidUsernameData) {
  test(`CSV Invalid username: ${row.username}`, async ({ loginPage }) => {
    await loginPage.doLogin(row.username, row.password);
    await expect(loginPage.invalidLoginError).toBeVisible();
  });
}

// Scenario 2: Verify invalid password combinations
for (const [index, row] of invalidPasswordData.entries()) {
  test(`CSV Invalid password scenario ${index + 1}`, async ({ loginPage }) => {
    await loginPage.doLogin(row.username, row.password);

    await expect(loginPage.invalidLoginError).toBeVisible();
  });
}