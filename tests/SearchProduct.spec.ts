import {test} from "@playwright/test"
import {LandingPage} from "../Pages/LandingPage"
import { HomePage } from "../Pages/HomePage"
import { ProductsPage } from "../Pages/ProductsPage"
test ("Search Product" , async({page})=>
{
 
    const lp = new LandingPage(page)
    const hp = new HomePage(page)
    const prdctpage = new ProductsPage(page)


    await lp.validLogin()
    await hp.navigateToProductsPage()
    await prdctpage.searchProduct("men tshirt")


})