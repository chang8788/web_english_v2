const { expect } = require('@playwright/test');

class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.menuThi = page.locator("#nav-exam");

//     this.signupLoginLink = page.locator("a[href='/login']");
//     this.logoutLink = page.locator("a[href='/logout']");
//     this.deleteAccountLink = page.locator("a[href='/delete_account']");
//     this.loggedInUserText = page.locator('li:has-text("Logged in as")');
  }


  async goto() {
      await this.page.goto('/');
    }

  async verifyHomePageIsVisible() {
      await expect(this.page).toHaveURL(/.*app.hhm.beauty/);
      await expect(this.page.locator('body')).toBeVisible();
    }

  async clickMenuThi() {
      await this.menuThi.click();
    }

  }

module.exports = { HomePage };
