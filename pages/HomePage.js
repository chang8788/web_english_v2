const { expect } = require('@playwright/test');

class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.signupLoginLink = page.locator("a[href='/login']");
    this.logoutLink = page.locator("a[href='/logout']");
    this.deleteAccountLink = page.locator("a[href='/delete_account']");
    this.loggedInUserText = page.locator('li:has-text("Logged in as")');
  }

  async goto() {
    await this.page.goto('/');
  }

  async verifyHomePageIsVisible() {
    await expect(this.page).toHaveURL(/.*automationexercise.com/);
    await expect(this.page.locator('body')).toBeVisible();
  }

  async clickSignupLogin() {
    await this.signupLoginLink.click();
  }

  async clickLogout() {
    await this.logoutLink.click();
  }

  async clickDeleteAccount() {
    await this.deleteAccountLink.click();
  }

  async verifyLoggedInAs(username) {
    await expect(this.page.locator(`text=Logged in as ${username}`)).toBeVisible();
  }

  async verifyAccountDeleted() {
    await expect(this.page.locator('h2[data-qa="account-deleted"]')).toHaveText(/ACCOUNT DELETED!/i);
  }

  async clickContinueAfterDelete() {
    await this.page.locator('a[data-qa="continue-button"]').click();
  }
}

module.exports = { HomePage };
