const { test } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');

test.describe('Test Case 2: Login User with correct email and password', () => {
  let validName;
  let validEmail;
  let validPassword;

  test.beforeEach(async ({ page }) => {
    // Để Test Case 2 độc lập không bị dính data cũ, ta sẽ tạo ngẫu nhiên 1 tài khoản trước khi test Login
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);

    validName = faker.person.firstName();
    validEmail = faker.internet.email();
    validPassword = faker.internet.password();

    // Thực hiện đăng ký
    await homePage.goto();
    await homePage.clickSignupLogin();
    await loginPage.signupInitial(validName, validEmail);
    
    await signupPage.fillAccountDetails({
      title: 'Mr.',
      password: validPassword,
      day: '5', month: '5', year: '2000',
      newsletter: false, optin: false,
      firstName: validName, lastName: faker.person.lastName(),
      company: 'Test Co.',
      address: '123 Test St',
      country: 'United States',
      state: 'NY', city: 'New York', zipcode: '10001',
      mobileNumber: '123456789'
    });
    await signupPage.clickCreateAccount();
    await signupPage.clickContinueAfterCreate();
    
    // Đăng xuất để chuẩn bị cho test Login
    await homePage.clickLogout();
  });

  test('Login User with correct email and password', async ({ page }) => {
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

    // 6. Enter correct email address and password
    // 7. Click 'login' button
    await loginPage.login(validEmail, validPassword);

    // 8. Verify that 'Logged in as username' is visible
    await homePage.verifyLoggedInAs(validName);

    // 9. Click 'Delete Account' button
    await homePage.clickDeleteAccount();

    // 10. Verify that 'ACCOUNT DELETED!' is visible
    await homePage.verifyAccountDeleted();
    await homePage.clickContinueAfterDelete();
  });
});
