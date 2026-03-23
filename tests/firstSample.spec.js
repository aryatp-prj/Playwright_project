const { test, expect } = require('@playwright/test'); 
// require() is a built-in Node.js function used to import modules
// test is used to define a test case
// expect is used for assertions (validation)

test('Sample test case', async ({ page }) => {
    await page.goto('https://www.google.com');
    await expect(page).toHaveTitle(/Google/);
    const title = await page.title(); //get title
    console.log("Title name is: ", title);

    

});