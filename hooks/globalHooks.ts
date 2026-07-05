import { test } from '@playwright/test';


test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test.afterEach(async ({ page }, testInfo) => {

    const status = testInfo.status;

    if (status === 'passed') {
        await page.screenshot({
            path: `screenshots/Passed/${testInfo.title}.png`
        });
    }

    if (status === 'failed') {
        await page.screenshot({
            path: "D:\Playwright Automation projects\Swag Labs\screenshots\Failed\Login Test.png"
        });
    }

});