const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://app.hhm.beauty');
  await page.click('#nav-exam');
  await page.waitForTimeout(3000);
  const cards = await page.$$eval('.hub-card', els => els.map(el => ({ text: el.innerText.replace(/\n/g, ' '), html: el.outerHTML })));
  console.log(JSON.stringify(cards, null, 2));
  await browser.close();
})();
