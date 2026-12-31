const { test, expect } = require("../fixtures/pages.fixture");
const testData = require("../testdata.json");

test("Verify successful login", async function({loginPage, page}){
    await loginPage.successfulLogin(testData[0].username,testData[0].password);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})


test("Verify unsuccessful login", async function({loginPage}){
    await loginPage.unsuccesfulLogin(testData[1].username,testData[1].password);
     await expect(loginPage.errorMessage).toHaveText(
      "Epic sadface: Username and password do not match any user in this service"
    );
})


test('Verify locked out account', async function({loginPage}){
   await loginPage.lockedAccount(testData[2].username,testData[2].password);
    await expect(loginPage.errorMessage).toHaveText(
     "Epic sadface: Sorry, this user has been locked out."
    );
})

test('Verify login performance', async function({loginPage}){
    await loginPage.slowLogin(testData[3].username,testData[3].password);
})

