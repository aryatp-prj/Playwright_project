const { test, expect} = require('@playwright/test')

test("Valid login", async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/login');

    await page.locator("input[id='username']").fill("tomsmith");

    await page.locator("input[id='password']").fill('SuperSecretPassword!');

    await page.locator("button[type='submit']").click();

    await expect(page).toHaveURL(/secure/);

    const currenturl1 = await page.url();

    console.log("current url is ", currenturl1);

    await expect(page.getByRole('link', { name : 'Logout'})).toBeVisible();

});