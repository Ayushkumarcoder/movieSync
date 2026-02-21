import { test, expect } from '@playwright/test';

test('Dashboard loads correctly and displays key widgets', async ({ page }) => {
  await page.goto('/');

  // Expect title
  await expect(page).toHaveTitle(/FleetGuard/);

  // Expect the Command Center header
  await expect(page.locator('text=COMMAND CENTER')).toBeVisible();

  // Expect key statistical widgets to be rendered
  await expect(page.getByText('TOTAL OPEN ALERTS')).toBeVisible();
  
  // Navigate to Rule Config
  const ruleConfigTab = page.locator('nav').getByText('Rule Config');
  await expect(ruleConfigTab).toBeVisible();
  await ruleConfigTab.click();

  // Validate we arrived at Rule Configuration
  await expect(page.getByText('Manage logic and thresholds for system-wide incident escalations.')).toBeVisible();
});
