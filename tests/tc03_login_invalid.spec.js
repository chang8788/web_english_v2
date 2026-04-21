const { test } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Test Case 3: Login User with incorrect email and password', () => {
  test('Login User with incorrect email and password', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    // 1. Launch browser
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.goto();

    // 3. Verify that home page is visible successfully
    await homePage.verifyHomePageIsVisible();

    // 4. Click on 'Signup / Login' button
    await homePage.clickSignupLogin();

    // 5. Verify 'Login to your account' is visible
    await loginPage.verifyLoginVisible();

    // 6. Enter incorrect email address and password
    // 7. Click 'login' button
    const incorrectEmail = faker.internet.email();
    const incorrectPassword = faker.internet.password();
    
    await loginPage.login(incorrectEmail, incorrectPassword);

    // 8. Verify error 'Your email or password is incorrect!' is visible
    await loginPage.verifyLoginError();
  });
});
