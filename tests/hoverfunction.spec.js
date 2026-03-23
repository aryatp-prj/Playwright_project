const {test, expect} = require ('@playwright/test')

test ('Sample function with hover', async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/hovers');

    const hoverfun = async(index) => {   //async function hoverfun(index) this also correct (old)

    const user = page.locator('.figure').nth(index); 

    await user.hover();

    const username = await user.locator('h5').textContent();

    console.log(username);

    }

    await hoverfun(0);
    await hoverfun(1);
    await hoverfun(2);

    
    
});