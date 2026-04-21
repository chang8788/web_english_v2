const { expect } = require('@playwright/test');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    
    // Đăng nhập
    this.loginEmailInput = page.locator('input[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.loginErrorText = page.locator('form[action="/login"] > p');

    // Đăng ký mới
    this.signupNameInput = page.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
  }

  async verifyLoginVisible() {
    await expect(this.page.locator('h2:has-text("Login to your account")')).toBeVisible();
  }

  async verifySignupVisible() {
    await expect(this.page.locator('h2:has-text("New User Signup!")')).toBeVisible();
  }

  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginError() {
    await expect(this.loginErrorText).toHaveText('Your email or password is incorrect!');
    await expect(this.loginErrorText).toBeVisible();
  }

  async signupInitial(name, email) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }
}

module.exports = { LoginPage };
