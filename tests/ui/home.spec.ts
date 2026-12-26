import { test, expect } from "../../src/fixtures/pageFixtures";

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goToLoginPage();
  await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
});

test(`home page title test`, async ({ homePage }) => {
  const pageTitle = await homePage.getHomePageTitle();
  expect(pageTitle).toBe(`My Account`);
});

test(`home page headers exist test`, async ({ homePage }) => {
  let allHeaders = await homePage.getHomePageHeader();
  expect(allHeaders).toHaveLength(4);
  expect(allHeaders).toEqual([
    `My Account`,
    `My Orders`,
    `My Affiliate Account`,
    `Newsletter`,
  ]);
});
