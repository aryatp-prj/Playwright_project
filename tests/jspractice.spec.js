const { test } = require('@playwright/test');

test('JS practice - function', async () => {
  function namefun(name) {
    console.log('My name is ' + name);
  }

  namefun('Arya');
  namefun('Tester');
});

test ('Add function', async() => {

    function add(a,b){
        return a+b;
    };
    const result = add(2,4);

    console.log("Result is " + result);
});

test ('check age', async() => {

    function age(agenum){

        if (agenum<18){
        return "Cuatomer is minor";
        }
        else{
            return "Customer is not minor";
        }

    }

    let agenum = age(12);
    console.log(agenum);

    


});
