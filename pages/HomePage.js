const { expect } = require('@playwright/test');
// Import expect - hàm dùng để xác nhận xem một điều kiện khác có đúng hay không?
// 1 class đại diện cho một page
class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  // Constructor hàm này để khai báo các locator
  constructor(page) {
    this.page = page;
    this.menuThi = page.locator("#nav-exam");
    this.buttonSpeakingExam = page.locator('.hub-card', { hasText: 'Speaking Exam' });
    this.buttonLuyenSolo = page.locator("button.generate-btn", { hasText: "LUYỆN SOLO" });
    this.buttonTiep = page.locator("button", { hasText: "Tiếp" });


    //     this.signupLoginLink = page.locator("a[href='/login']");
    //     this.logoutLink = page.locator("a[href='/logout']");
    //     this.deleteAccountLink = page.locator("a[href='/delete_account']");
    //     this.loggedInUserText = page.locator('li:has-text("Logged in as")');
  }

  // hàm truy cập vào trang gốc
  async goto() {
    await this.page.goto('/');
  }

  async verifyHomePageIsVisible() {
    await expect(this.page).toHaveURL(/.*app.hhm.beauty/);// kiểm tra có chứa chuỗi app.hhm.beauty không?
    await expect(this.page.locator('body')).toBeVisible();
  }

  async clickMenuThi() {
    await this.menuThi.click();
  }
  async clickButtonSpeakingExam() {
    await this.buttonSpeakingExam.click();
  }
  async clickButtonLuyenSolo() {
    await this.buttonLuyenSolo.click();
  }
  async clickButtonTiep() {
    await this.buttonTiep.click();
  }
}

module.exports = { HomePage };
