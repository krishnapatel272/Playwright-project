const {expect} = require("@playwright/test");

class Checkout {

  constructor(page) {
    this.page = page;
    this.firstname = page.getByRole("textbox",{name:"First Name"});
    this.lastname = page.getByRole("textbox",{name:"Last Name"});
    this.postcode = page.getByRole("textbox",{name:"Zip/Postal Code"});
    this.continue = page.getByRole("button",{name:"Continue"});
    this.errorButton = ".error-button";
    this.finishButton = page.getByRole("button",{name:"Finish"});
    this.checkoutComplete = page.getByRole("heading",{name:"Thank you for your order!"})
  
  }

  async successfulCheckout() {
    await this.firstname.fill('test');
    await this.lastname.fill('test');
    await this.postcode.fill('test');
    await this.continue.click();
    await this.finishButton.click();
    //await expect(this.page.locator(this.checkoutComplete)).toBeVisible();
  }

  async blankDetails() {
    await this.firstname.fill('');
    await this.lastname.fill('');
    await this.postcode.fill('');
    await this.continue.click();
   // await expect(this.page.locator(this.errorButton)).toBeVisible();
  }
}

module.exports = Checkout;