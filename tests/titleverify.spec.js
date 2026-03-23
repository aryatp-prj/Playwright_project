const { test, expect} = require('@playwright/test')

test('title check', async ({page}) => {
    await page.goto('https://google.com');
    const url = await page.url();
    console.log('Page url is ', url);
    await expect(page).toHaveTitle(/Google/);
    const title = await page.title();
    console.log('page title is ', title);
});



