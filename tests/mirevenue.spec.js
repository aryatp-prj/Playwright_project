const { test, expect} = require('@playwright/test')

test ("login mirevenue", async ({page}) => {

    await page.goto("http://localhost:9080/ndb-miApp/");

    await page.locator("#gwt-debug-login-username").fill("testmaker1");

    await page.locator("#gwt-debug-login-password").fill("testmaker1");

    await page.getByRole('button', {name: 'Login'}).click();

    const pagecontent = await page.locator('body').innerText();

    await expect(pagecontent.includes("Summary")).toBeTruthy();

    await page.waitForTimeout(5000);

    
})