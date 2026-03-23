const { test, expect } = require('@playwright/test')

test('Second one', async ({page}) => {

    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
    const title = await page.title();
    console.log("title is :", title);
    
});

test.skip('For learning tobe and tocontain function', async ({page}) => {
    
    expect(100).toBe(100);
    expect("Arya").toContain("Ar");
});

test.only('thirsd one', async ({page}) => {
    
    expect(true).toBeTruthy();
});

test.only('fourth test', async ({page}) => {
    expect("Arya Pranav".includes("Arya")).toBeTruthy();

});
    

   
    
