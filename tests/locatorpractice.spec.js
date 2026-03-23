const { test, expect } = require('@playwright/test');

test('fill username', async ({ page }) => {
  await page.goto('https://dd-demo-tau.vercel.app/playwright-practice.html');

  const username = page.locator("#label-input");
  await username.fill('Arya');
  await page.locator("#placeholder-input").fill("passwr");
  await page.getByRole('button', { name : 'Submit Button'}).click();
  await page.getByTitle('User Title').fill("agdy");
  await page.getByTestId('login-testid').fill("gdg");
  const text = await page.getByAltText('Company Logo');
  await expect(text).toHaveText('Logo');
  console.log("text is ", text);
  await expect(username).toHaveValue('Arya');
});