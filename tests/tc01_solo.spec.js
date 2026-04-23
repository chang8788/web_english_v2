const { test } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { HomePage } = require('../pages/HomePage');
// const { LoginPage } = require('../pages/LoginPage');
// const { SignupPage } = require('../pages/SignupPage');

test.describe('Testcase 1 - Solo', () => {
  test('Click menuThi', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();
    await homePage.verifyHomePageIsVisible();
    await page.waitForTimeout(2000);

    await homePage.clickMenuThi();
    await page.waitForTimeout(2000);

    await homePage.clickButtonSpeakingExam();
    await page.waitForTimeout(2000);

    await homePage.clickButtonLuyenSolo();
    await page.waitForTimeout(2000);

    await homePage.clickButtonTiep();
    await page.waitForTimeout(2000);
  });
});
