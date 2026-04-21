const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  /* Phóng lớn tất cả các test thay vì chạy song song nếu muốn chạy dễ đọc, hoặc cho song song cũng được */
  fullyParallel: true,
  /* Báo lỗi nếu chạy .only trên CI */
  forbidOnly: !!process.env.CI,
  /* Thử lại 1 lần trên CI */
  retries: process.env.CI ? 1 : 0,
  /* Số lượng worker phân bổ */
  workers: process.env.CI ? 1 : undefined,
  /* Tuỳ chọn Reporter */
  reporter: 'html',

  use: {
    /* Đặt base URL cố định để dễ quản lý */
    baseURL: 'http://automationexercise.com',
    /* Thu lại trace nếu test fail */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Cấu hình các Browser */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
