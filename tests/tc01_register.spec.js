const { test } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');

test.describe('Test Case 1: Register User', () => {
  test('Register User with valid information', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);

    // Dữ liệu giả lập
    const username = faker.person.firstName();
    const email = faker.internet.email();

    // 1. Launch browser (Được thực hiện bởi Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.goto();

    // 3. Verify that home page is visible successfully
    await homePage.verifyHomePageIsVisible();

    // 4. Click on 'Signup / Login' button
    await homePage.clickSignupLogin();

    // 5. Verify 'New User Signup!' is visible
    await loginPage.verifySignupVisible();

    // 6. Enter name and email address
    // 7. Click 'Signup' button
    await loginPage.signupInitial(username, email);

    // 8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
    await signupPage.verifyEnterAccountInfoVisible();

    // 9. Fill details: Title, Name, Email, Password, Date of birth
    // 10. Select checkbox 'Sign up for our newsletter!'
    // 11. Select checkbox 'Receive special offers from our partners!'
    // 12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
    const accountDetails = {
      title: 'Mr.',
      password: faker.internet.password(),
      day: '10',
      month: '12',
      year: '1990',
      newsletter: true,
      optin: true,
      firstName: username,
      lastName: faker.person.lastName(),
      company: faker.company.name(),
      address: faker.location.streetAddress(),
      address2: faker.location.secondaryAddress(),
      country: 'United States', // Dropdown options (India, United States, Canada, Australia, Israel, New Zealand, Singapore)
      state: faker.location.state(),
      city: faker.location.city(),
      zipcode: faker.location.zipCode(),
      mobileNumber: faker.phone.number()
    };
    await signupPage.fillAccountDetails(accountDetails);

    // 13. Click 'Create Account button'
    await signupPage.clickCreateAccount();

    // 14. Verify that 'ACCOUNT CREATED!' is visible
    await signupPage.verifyAccountCreated();

    // 15. Click 'Continue' button
    // Xử lý potential Ad iframe block khi click continue
    await signupPage.clickContinueAfterCreate();

    // 16. Verify that 'Logged in as username' is visible
    await homePage.verifyLoggedInAs(username);

    // 17. Click 'Delete Account' button
    await homePage.clickDeleteAccount();

    // 18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
    await homePage.verifyAccountDeleted();
    await homePage.clickContinueAfterDelete();
  });
});
