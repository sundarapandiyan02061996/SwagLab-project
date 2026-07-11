import { chromium } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

async function globalLogin() {

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    console.log("USERNAME =", process.env.SWAG_USERNAME);
    console.log("PASSWORD =", process.env.SWAG_PASSWORD);

    await page.goto(process.env.BASE_URL!);

    await page.fill(
        "//input[@id='user-name']",
        process.env.SWAG_USERNAME!
    );

    await page.fill(
        "//input[@id='password']",
        process.env.SWAG_PASSWORD!
    );

    await page.click("//input[@id='login-button']");

    await context.storageState({
        path: "storageState.json"
    });

    await browser.close();
}

export default globalLogin;