const { test, expect } = require("../fixtures/pages.fixture.js");
const testData = require("../testdata.json");


test("Proceed to checkout", async function({ loginPage, productPage, cartPage,page}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await productPage.addToCart();
  await productPage.proceedToCart();
  await cartPage.proceedToCheckout();
  await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");

})

test("Click Continue Shopping", async function({ loginPage, productPage, cartPage, page}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await productPage.addToCart();
  await productPage.proceedToCart();
  await cartPage.continueShopping();
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})

test("Remove item from cart", async function({ loginPage, productPage, cartPage}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await productPage.addToCart();
  await productPage.proceedToCart();
  await cartPage.removeItem();
})