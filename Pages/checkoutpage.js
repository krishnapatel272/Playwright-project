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
    this.cancel = page.getByRole("button",{name:"Cancel"});
  
  }

  async validDetails() {
    await this.firstname.fill('test');
    await this.lastname.fill('test');
    await this.postcode.fill('test');
    await this.continue.click();
  }

  async confirmCheckout(){
    await this.finishButton.click();
  }

  async blankDetails() {
    await this.firstname.fill('');
    await this.lastname.fill('');
    await this.postcode.fill('');
    await this.continue.click();
  }

  async cancelCheckout(){
    await this.cancel.click();
  }
}

module.exports = Checkout;