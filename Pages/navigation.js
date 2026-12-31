class Navigation{

  constructor(page){
  this.page = page;
  this.burgerMenu = page.getByRole("button",{name:"Open Menu"});
  this.logoutLink = page.getByRole("button",{name:"Logout"});
  this.aboutLink = page.getByRole("link",{name:"About"});
  this.dynamicLink = page.getByRole("button",{name:"Dynamic Catalog"});
  this.sliderLink = page.getByRole("button",{name:"Slider"});
  }

  async logout(){
    await this.burgerMenu.click();
    await this.logoutLink.click();
  }

  async about(){
    await this.burgerMenu.click();
    await this.aboutLink.click();
  }

  async dynamic(){
    await this.burgerMenu.click();
    await this.dynamicLink.click();
    await this.sliderLink.click();
  }
}
  module.exports = Navigation;

