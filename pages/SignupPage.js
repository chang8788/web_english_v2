const { expect } = require('@playwright/test');

class SignupPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.titleMrsRadio = page.locator('#id_gender2'); // Mrs.
    this.titleMrRadio = page.locator('#id_gender1');  // Mr.

    this.passwordInput = page.locator('input[data-qa="password"]');
    this.daysSelect = page.locator('select[data-qa="days"]');
    this.monthsSelect = page.locator('select[data-qa="months"]');
    this.yearsSelect = page.locator('select[data-qa="years"]');

    this.newsletterCheckbox = page.locator('#newsletter');
    this.optinCheckbox = page.locator('#optin');

    this.firstNameInput = page.locator('input[data-qa="first_name"]');
    this.lastNameInput = page.locator('input[data-qa="last_name"]');
    this.companyInput = page.locator('input[data-qa="company"]');
    this.addressInput = page.locator('input[data-qa="address"]');
    this.address2Input = page.locator('input[data-qa="address2"]');
    this.countrySelect = page.locator('select[data-qa="country"]');
    this.stateInput = page.locator('input[data-qa="state"]');
    this.cityInput = page.locator('input[data-qa="city"]');
    this.zipcodeInput = page.locator('input[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('input[data-qa="mobile_number"]');

    this.createAccountButton = page.locator('button[data-qa="create-account"]');
  }

  async verifyEnterAccountInfoVisible() {
    await expect(this.page.locator('h2:has-text("Enter Account Information")')).toBeVisible();
  }

  async fillAccountDetails(details) {
    if (details.title === 'Mr.') {
      await this.titleMrRadio.check();
    } else {
      await this.titleMrsRadio.check();
    }

    await this.passwordInput.fill(details.password);
    await this.daysSelect.selectOption(details.day);
    await this.monthsSelect.selectOption(details.month);
    await this.yearsSelect.selectOption(details.year);

    if (details.newsletter) await this.newsletterCheckbox.check();
    if (details.optin) await this.optinCheckbox.check();

    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.companyInput.fill(details.company);
    await this.addressInput.fill(details.address);
    await this.address2Input.fill(details.address2 || '');
    await this.countrySelect.selectOption(details.country);
    await this.stateInput.fill(details.state);
    await this.cityInput.fill(details.city);
    await this.zipcodeInput.fill(details.zipcode);
    await this.mobileNumberInput.fill(details.mobileNumber);
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }

  async verifyAccountCreated() {
    await expect(this.page.locator('h2[data-qa="account-created"]')).toHaveText(/ACCOUNT CREATED!/i);
  }

  async clickContinueAfterCreate() {
    await this.page.locator('a[data-qa="continue-button"]').click();
  }
}

module.exports = { SignupPage };
