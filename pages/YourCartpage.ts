import { Page , expect , Locator } from '@playwright/test';
import { BaseClass } from '../utils/CommonMethods';

export class YourCartpage
{
    page : Page;
    public readonly CheckoutButton: Locator;

    constructor(page : Page)
    {
        this.page = page;
        this.CheckoutButton = page.locator("(//button[text()='Checkout'])[1]");
    }

    async Checkout()
    {
       // await BaseClass.verifyElementVisible(this.CheckoutButton);
        await BaseClass.clickElement(this.CheckoutButton);
    }
}