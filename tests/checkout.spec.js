const { test, expect } = require("../fixtures/pages.fixture.js");
const testData = require("../testdata.json");

test("Verify successful checkout", async function ({ loginPage, productPage, cartPage, checkoutPage}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await productPage.addToCart();
  await productPage.proceedToCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.successfulCheckout();
  await expect(checkoutPage.checkoutComplete).toBeVisible();
})

test("Verify error state for blank details", async function ({ loginPage, productPage, cartPage, checkoutPage,page }){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await productPage.addToCart();
  await productPage.proceedToCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.blankDetails();
  await expect(page.locator(checkoutPage.errorButton)).toBeVisible();

})