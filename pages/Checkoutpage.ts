import{ Page, expect , Locator } from '@playwright/test';
import { BaseClass } from '../utils/CommonMethods';

export class Checkoutpage
{
    page : Page;    
    public readonly Firstname: Locator;
    public readonly Lastname: Locator;
    public readonly Postalcode: Locator 
    public readonly ContinueButton: Locator;
    public readonly FinishButton: Locator;
    public readonly BacktoProductsButton: Locator;

    constructor(page : Page)
    {
        this.page = page;
        this.Firstname = page.locator("//input[@id='first-name']");
        this.Lastname = page.locator("//input[@id='last-name']");
        this.Postalcode = page.locator("//input[@id='postal-code']");
        this.ContinueButton = page.locator("(//input[@id='continue'])[1]");
        this.FinishButton = page.locator("(//button[@id='finish'])[1]");
        this.BacktoProductsButton = page.locator("(//button[text()='Back Home'])[1]");
    }

    async EnterCheckoutDetails()
    {
        
      //  await BaseClass.verifyElementVisible(this.Firstname);
        await BaseClass.fillElement(this.Firstname, 'sundar');
        await BaseClass.fillElement(this.Lastname, 'pandiyan');
        await BaseClass.fillElement(this.Postalcode, '600001'); 
        await BaseClass.verifyElementVisible(this.ContinueButton);
        await BaseClass.clickElement(this.ContinueButton);
        await BaseClass.verifyElementVisible(this.FinishButton);
        await BaseClass.clickElement(this.FinishButton);
        await BaseClass.verifyElementVisible(this.BacktoProductsButton);
        await BaseClass.clickElement(this.BacktoProductsButton);

    }
}
