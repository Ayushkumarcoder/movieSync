import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://localhost:5174/app');
  // Wait to ensure charts and data are rendered
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'public/dashboard-preview.png' });
  await browser.close();
})();
