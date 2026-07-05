import { test } from "../fixtures/baseFixture";
import { expect } from "@playwright/test";
import { Loginpage } from "../pages/Loginpage";
import { Productpage } from "../pages/Productpage";
import { YourCartpage } from "../pages/YourCartpage";



test("Login Test", async ({ page, loginpage, productpage, yourcartpage, checkoutpage }) => {

    await loginpage.Login();
    await productpage.Addtocart();
    await yourcartpage.Checkout();
    await checkoutpage.EnterCheckoutDetails();
    await productpage.logout();
})   
    