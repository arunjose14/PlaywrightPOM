import { Page , Locator, expect } from "@playwright/test";
export class ProductsPage{

readonly searchBar :Locator;
readonly submitSearchBtn :Locator
page:Page;
readonly SEARCHED_PRODUCT_header :Locator
readonly searchResultscards
    constructor(page:Page)
    {
        this.page=page;
       this.searchBar = page.locator('input#search_product');
       this.submitSearchBtn = page.locator('button#submit_search');
       this.SEARCHED_PRODUCT_header = page.getByText("Searched Products")
       this.searchResultscards = page.locator(".single-products")
    }


    async searchProduct(searchitem:string)
    {
         await this.searchBar.fill(searchitem);
         await this.submitSearchBtn.click()
         await expect(this.SEARCHED_PRODUCT_header).toBeVisible()
         console.log("SEARCHED_PRODUCT_header is displayed")
        await expect(this.searchResultscards).toBeVisible()
        await expect(this.searchResultscards).toContainText(searchitem, { ignoreCase: true })


    }
}