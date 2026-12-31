const { test, expect } = require("../fixtures/pages.fixture.js");
const testData = require("../testdata.json");

test("Add item to cart", async function({loginPage, productPage, page}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await productPage.addToCart();
  await expect(productPage.removeButton).toBeVisible();
  await expect(productPage.cartBadge).toHaveText("1");
}
)

test("Remove item from cart", async function({loginPage, productPage}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await productPage.addToCart();
  await productPage.removeFromCart();
  await expect(productPage.addButton).toBeVisible();
  await expect(productPage.cartBadge).not.toHaveText("1");
}
)

test("Filter an option", async function({loginPage, productPage}){
  await loginPage.successfulLogin(testData[0].username,testData[0].password);
  await productPage.filterOption();
})