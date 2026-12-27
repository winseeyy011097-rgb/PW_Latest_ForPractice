import { test, expect } from "../../src/fixtures/pageFixtures";

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goToLoginPage();
  await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
});

test(`search test count`, async ({ homePage, searchResultPage }) => {
  await homePage.doSearch("Macbook");
  const searchResultCount = await searchResultPage.getProductSearchResultCount();
  expect(searchResultCount).toBeGreaterThan(0);
});

test(`verify user is able to land on the product page`, async ({homePage, searchResultPage}) => {
  await homePage.doSearch("Macbook");
  await searchResultPage.selectProduct("MacBook Pro");
});
