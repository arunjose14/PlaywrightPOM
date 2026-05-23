import {test} from "@playwright/test"
import {LandingPage} from "../Pages/LandingPage"
test ("Valid Login" , async({page})=>
{
 
    const lp = new LandingPage(page)
    await lp.validLogin()


})