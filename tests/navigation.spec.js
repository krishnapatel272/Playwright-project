const { test, expect } = require("../fixtures/pages.fixture.js");
const testData = require("../testdata.json");


test("Logout from application", async function ({loginPage, navigation, page}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await navigation.logout();
  await expect(page).toHaveURL("https://www.saucedemo.com/");

})

test("Navigate to About page", async function({loginPage, navigation, page}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await navigation.about();
  await expect(page).toHaveTitle("Sauce Labs: Cross Browser, Mobile & AI Test Automation");

})

test("Click the Dynamic Catalog link", async function({loginPage, navigation,page}){
 await loginPage.successfulLogin(testData[0].username,testData[0].password);
 await navigation.dynamic();
 await expect(page).toHaveURL("https://www.saucedemo.com/dynamic-catalog-slider.html");

} )