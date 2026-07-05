import { Page , Locator } from "@playwright/test";
export class HomePage{

readonly productTab :Locator;
page:Page;
    constructor(page:Page)
    {
        this.page=page;
       this.productTab = page.locator('a[href="/products"]');
    }


    async navigateToProductsPage()
    {
         await this.productTab.click()
    }
}