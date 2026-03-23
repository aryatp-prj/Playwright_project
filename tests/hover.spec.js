const { test, expect } = require('@playwright/test');

test('hover practice', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/hovers');

  const user3 = page.locator('.figure').nth(2);

  await user3.hover();

  await expect(user3.locator('h5')).toHaveText('name: user3');

  const link = user3.getByRole('link', { name: 'View profile' });
  await expect(link).toBeVisible();

  await link.click();

  await expect(page).toHaveURL(/users\/3/);
});