const { test, expect} = require('@playwright/test')

test("Invali login and verify text message", async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/login');

    await page.locator("input[name='username']").fill("arya");
    await page.locator("input[name='password']").fill("password");
    await page.locator("button[type='submit']").click();
    await expect(page.locator("div[id='flash']")).toContainText("Your username is invalid!");

})

// locator - id with #
test("Invali login and verify text message11", async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/login');

    await page.locator("#username").fill("arya");
    await page.locator("#password").fill("password");
    await page.locator("button[type='submit']").click();
    await expect(page.locator("#flash")).toContainText("Your username is invalid!");
    const message = await page.locator("#flash").innerText(); // or textContent()
    console.log("message is ", message);
})

