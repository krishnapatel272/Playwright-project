class LoginPage{

  constructor(page){
    this.page = page;
    this.username = page.getByRole("textbox",{name:"Username"});
    this.password = page.getByRole("textbox",{name:"Password"});
    this.button= page.getByRole("button",{name:"Login"});
    this.errorMessage = page.getByRole("alert");
  }

  async successfulLogin(username,password){
    await this.page.goto("https://www.saucedemo.com/");
    await this.username.fill(username);
    await this.password.fill(password);
    await this.button.click();
    
  }

 async unsuccesfulLogin(username,password){
    await this.page.goto("https://www.saucedemo.com/");
    await this.username.fill(username);
    await this.password.fill(password);
    await this.button.click();
  }

  async lockedAccount(username,password){
    await this.page.goto("https://www.saucedemo.com/");
    await this.username.fill(username);
    await this.password.fill(password);
    await this.button.click();
  }

  async slowLogin(username,password){
    await this.page.goto("https://www.saucedemo.com/");
    await this.username.fill(username);
    await this.password.fill(password);
    await this.button.click();
  }

}

module.exports=LoginPage;