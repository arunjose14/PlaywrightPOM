import {expect, test} from '@playwright/test'
import { LandingPage } from '../Pages/LandingPage'
import { HomePage } from '../Pages/HomePage'

test("Fill Contact us form",async ({page})=>{



const lp = new LandingPage(page)
const hp = new HomePage(page)

await lp.validLogin()
await hp.fillContactForm()
await expect(hp.ContactSuccssMsg).toBeVisible()

})