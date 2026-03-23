const { test, expect } = require('@playwright/test'); 

test('Sample test case', async ({ page }) => {
    const flag = true;
    if (flag){
        console.log("condition satiesfied");
    }
    else{
        console.log("condition not satiesfied");
    }
});

test('Sample test case2', async ({ page }) => {
    const flag1 = false;
    if (flag1){
        console.log("condition satiesfied");
    }
    else{
        console.log("condition not satiesfied");
    }
});

//while loop - entry control loop
test('Sample test case3', async ({ page }) => {
    let i=0;
    while(i<10){
        i++;
        console.log(i);
    }
});

// do while - (exit control loop)

test('Sample test case4', async ({ page }) => {
let j = 0;

do {
    j++;
    console.log(j);
}while(j<10);
});

