import { Page , Locator } from "@playwright/test";
export class HomePage{

readonly productTab :Locator;
readonly ContactUsLink:Locator;
readonly NameField:Locator 
readonly EmailField:Locator
readonly SubjectField:Locator
readonly MessageField: Locator
readonly FileUploadBtn:Locator
readonly SubmitBtn:Locator
readonly ContactSuccssMsg:Locator
page:Page;
   
    constructor(page:Page)
    {
        this.page=page;
       this.productTab = page.locator('a[href="/products"]');
       this.ContactUsLink = page.getByRole('link',{name :'Contact us'})
       this.NameField = page.getByRole('textbox', { name: 'Name' })
       this.EmailField = page.getByRole('textbox', { name: 'Email', exact: true })
       this.SubjectField =page.getByRole('textbox', { name: 'Subject' })
       this.MessageField = page.getByRole('textbox', { name: 'Your Message Here' })
       this.FileUploadBtn = page.getByRole('button', { name: 'Choose File' })
       this.SubmitBtn =  page.getByRole('button', { name: 'Submit' })
       this.ContactSuccssMsg = page.locator('#contact-page').getByText('Success! Your details have')
    }


    async navigateToProductsPage()
    {
         await this.productTab.click()
    }

    async fillContactForm()
    {
         await this.ContactUsLink.click()
         await this.NameField.fill("Arun Joseph")
         await this.EmailField.fill("arun@gmail.com")
         await this.SubjectField.fill("Test Subject")
         await this.MessageField.fill("TEST MESSAGE")
         await this.FileUploadBtn.setInputFiles("TestData/pic.png")

         //handling alert

         this.page.once('dialog', dialog => {
         console.log(`Dialog message: ${dialog.message()}`);
         dialog.accept()
         });
         await this.SubmitBtn.click()



    }
} 