import { Page,Locator } from "@playwright/test";
export class LandingPage{

    readonly LoginEmalField:Locator
    readonly LoginPasswordField:Locator
    readonly LoginButton:Locator
    page:Page
constructor(page:Page)
{
    this.page=page;
    this.LoginEmalField =  page.locator('//*[@data-qa="login-email"]')
    this.LoginPasswordField = page.getByPlaceholder("Password")
    this.LoginButton = page.locator('//button[@data-qa="login-button"]')
}


async validLogin(){

await this.page.goto("https://automationexercise.com/login")
    await this.LoginEmalField.fill("arun.jose@apple.com")
    await this.LoginPasswordField.fill("arunPass")
    await this.LoginButton.click()
}
}