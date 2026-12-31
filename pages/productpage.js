class Productpage{

  constructor(page){
    this.page = page;
    this.addButton = page.getByRole("button",{name:"Add to cart"}).first();
    this.removeButton = page.getByRole("button",{name:"Remove"}).first();
    this.cartBadge = page.getByRole("button",{name:/^Cart/});
    this.filter = page.getByRole("combobox",{name:"Sort products"});
  }

 async addToCart(){
  await this.addButton.click();
 }

 async removeFromCart(){
  await this.removeButton.click();
 }

 async proceedToCart(){
  await this.cartBadge.click();

 }

 async filterOption(){
  await this.filter.selectOption({label:"Price (low to high)"});
   }
 }
 
module.exports=Productpage;