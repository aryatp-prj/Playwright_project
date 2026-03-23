const { test, expect } = require('@playwright/test');

test('open Price Schedule', async ({ page }) => {
  await page.goto('http://localhost:9080/ndb-miApp/');

  await page.locator('#gwt-debug-login-username').fill('testmaker1');
  await page.locator('#gwt-debug-login-password').fill('testmaker1');
  await page.getByRole('button', { name: 'Login' }).click();

  // Wait until post-login UI is visible
  const jobs = page.getByText('Jobs', { exact: true });
  await expect(jobs).toBeVisible({ timeout: 15000 });

  await jobs.hover();

  const priceSchedule = page.getByText('Price Schedule', { exact: true });
  await expect(priceSchedule).toBeVisible({ timeout: 10000 });
  await priceSchedule.click();
});