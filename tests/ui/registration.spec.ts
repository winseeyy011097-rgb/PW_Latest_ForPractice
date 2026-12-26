import { test, expect } from "../../src/fixtures/pageFixtures";
import { CsvHelper } from "../../src/utils/CsvHelper";
import { JsonHelper } from "../../src/utils/JsonHelper";
import { Page } from '@playwright/test'
import { DataGenerator } from "../../src/utils/Datagenerator";

const dataGenerator = new DataGenerator();

// ============================================================================
// TEST SETUP
// ============================================================================

// Navigate to the login page before each test
test.beforeEach(async ({ registrationPage }) => {
    await registrationPage.goToRegistration();
});


// ============================================================================
// BASIC REGISTRATION PAGE TESTS
// ============================================================================

// Verify the registration page title
test("Registration page title test", async ({ registrationPage }) => {
    const registrationTitle = await registrationPage.getRegistrationPageTitle();
    expect(registrationTitle).toBe("Register Account");
});


// ============================================================================
// JSON DATA-DRIVEN TESTING
// Each test case uses a dedicated dataset identified by its JSON key
// ============================================================================

// Load login test data from JSON
const registerData = JsonHelper.readJson<
  Record<string, Record<string, string>>
>("src/test-data/ui/registerData.json");

// JSON - register an account valid credentials
test("JSON register with valid details", async ({ registrationPage ,page }) => {

  const randomEmail = `Wins${Date.now()}@gmail.com`;

  await registrationPage.doReg(
    registerData.validLogin.regfirstName,
    registerData.validLogin.reglastName,
    dataGenerator.generateEmail(),
    registerData.validLogin.regTelephone,
    registerData.validLogin.regPassword,
    registerData.validLogin.regConfirmPassword,
  );
    const title = await page.title();
    await registrationPage.pause();
    expect (title).toBe('Your Account Has Been Created!')
});


// ============================================================================
// CSV DATA-DRIVEN TESTING
// Generates independent tests using datasets filtered by scenario
// ============================================================================

// Load all login test data from CSV
const testDataCsv = CsvHelper.readCsv("src/test-data/ui/registerData.csv")[0];

//CSV - register an account valid credentials
test("CSV - register with valid details", async ({ registrationPage, page }) => {


  await registrationPage.doReg(
    testDataCsv.regfirstName,
    testDataCsv.reglastName,
    dataGenerator.generateEmail(),
    testDataCsv.regTelephone,
    testDataCsv.regPassword,
    testDataCsv.regConfirmPassword,
  );
    const title = await page.title();
    expect (title).toBe('Your Account Has Been Created!')
});


const testDataCsvs = CsvHelper.readCsv("src/test-data/ui/registerData.csv");

// Filter datasets by scenario
const validDetails = testDataCsvs.filter(
  (row) => row.scenario === "validdetail"
);

// CSV Registration - LOOP
for (const row of validDetails) {
  test(`CSV valid registrations: ${row.regfirstName}`, async ({ registrationPage ,page }) => {


    await registrationPage.doReg(
    testDataCsv.regfirstName,
    testDataCsv.reglastName,
    dataGenerator.generateEmail(),
    testDataCsv.regTelephone,
    testDataCsv.regPassword,
    testDataCsv.regConfirmPassword,
  );
    const title = await page.title();
    expect (title).toBe('Your Account Has Been Created!')
  });
}