const { test } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { HomePage } = require('../pages/HomePage');
// const { LoginPage } = require('../pages/LoginPage');
// const { SignupPage } = require('../pages/SignupPage');

test.describe('Test Case 1: Click menuThi', () => {
  test('Click menuThi', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    // 3. Verify that home page is visible successfully
    await homePage.verifyHomePageIsVisible();

    // 4. Click on 'Signup / Login' button
    await homePage.clickMenuThi();

    await page.waitForTimeout(3000); // Tạm dừng 3 giây để nhìn
  });
});
