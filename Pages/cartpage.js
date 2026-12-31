class Cartpage{

  constructor(page){
  this.page = page;
  this.checkoutButton = page.getByRole("button",{name:"Checkout"});
  this.continueShoppingButton = page.getByRole("button",{name:"Continue Shopping"});
  this.qty = ".cart_quantity";
  this.removeButton = page.getByRole("button",{name:"Remove"});
  }

  async proceedToCheckout(){
    await this.checkoutButton.click();
  }

  async continueShopping(){
    await this.continueShoppingButton.click();
  }
  
  async removeItem(){
    await this.removeButton.click();
  }
  
}

module.exports = Cartpage;