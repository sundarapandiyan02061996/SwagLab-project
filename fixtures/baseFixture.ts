import { test as base } from '@playwright/test';
import { Loginpage } from '../pages/Loginpage';
import { Productpage } from '../pages/Productpage';
import { YourCartpage } from '../pages/YourCartpage';
import { Checkoutpage } from '../pages/Checkoutpage';


type Fixture = { 
loginpage: Loginpage;
productpage: Productpage;
yourcartpage: YourCartpage;
checkoutpage: Checkoutpage;
};

export const test = base.extend<Fixture>({
    loginpage: async ({ page }, use) => {

        console.log("Before Each");

        await page.goto('/');

        const loginpage = new Loginpage(page);

        await use(loginpage);

        console.log("After Each");
    },


      productpage: async ({ page }, use) => {
        const productpage = new Productpage(page);
        await use(productpage);
    },

    yourcartpage: async ({ page }, use) => {
        const yourcartpage = new YourCartpage(page);
        await use(yourcartpage);
    },

    checkoutpage: async ({ page }, use) => {
        const checkoutpage = new Checkoutpage(page);
        await use(checkoutpage);
    }


});


