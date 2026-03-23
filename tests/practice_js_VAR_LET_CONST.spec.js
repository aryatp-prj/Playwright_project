const { test } = require('@playwright/test');

test('JS practice - function', async () => {

    var a = 10;
    var a = 30;
    console.log(a); // we can redeclare and reassign if we use var keyword - decalring variable
    let b = 40;
    b=9;
    console.log(b); // we can reassign value but cant redeclare variable using let keyword

    const c=9;
    console.log(c); // redeclaration and reassigning not possible using const keyword.

    


})