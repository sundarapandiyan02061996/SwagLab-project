import{ Page , expect , Locator } from '@playwright/test';
import { BaseClass } from '../utils/CommonMethods';

export class Productpage 
{
    page: Page;
    public readonly Addtocartbutton: Locator;
    public readonly OpenMenuButton: Locator;
    public readonly Shoppingcartbutton: Locator;
    public readonly LogoutButton: Locator;

    constructor(page : Page)
    {
        this.page = page;
        this.Addtocartbutton = page.locator("(//button[text()='Add to cart'])[1]");
        this.OpenMenuButton = page.locator("(//button[text()='Open Menu'])[1]");
        this.Shoppingcartbutton = page.locator("(//a[@class='shopping_cart_link'])[1]");
        this.LogoutButton = page.locator("//a[@id='logout_sidebar_link']");
    }

    async Addtocart()
    {
        await BaseClass.verifyElementVisible(this.Addtocartbutton);
        await BaseClass.clickElement(this.Addtocartbutton);
        await BaseClass.verifyElementVisible(this.Shoppingcartbutton);
        await BaseClass.clickElement(this.Shoppingcartbutton);   
    }

    async logout()
    {
       // await BaseClass.verifyElementVisible(this.OpenMenuButton);
        await BaseClass.clickElement(this.OpenMenuButton);
        await this.page.waitForTimeout(2000);
        await BaseClass.clickElement(this.LogoutButton);
    }

}