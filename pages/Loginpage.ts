import {Page , Locator , expect} from '@playwright/test';
import { BaseClass } from '../utils/CommonMethods';


export class Loginpage {
    page: Page;

    public readonly username: Locator;
    public readonly password: Locator;
    public readonly loginbutton: Locator;

    constructor(page : Page)
    {
        this.page = page;
        this.username = page.locator("//input[@id='user-name']");
        this.password = page.locator("//input[@id='password']");
        this.loginbutton = page.locator("//input[@id='login-button']");
    }

    async Login()
    {
        const env = (globalThis as any).process?.env ?? {};
        console.log("USERNAME =", env.USERNAME);
        console.log("PASSWORD =", env.PASSWORD);
        await this.username.fill(env.SWAG_USERNAME ?? '');
        await this.password.fill(env.SWAG_PASSWORD ?? '');
        //await this.page.pause();
        await this.loginbutton.click();
    }

}