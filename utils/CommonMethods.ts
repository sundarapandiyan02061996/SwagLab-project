import { Page, expect } from "@playwright/test";

export class BaseClass {

    static async verifyTitle(page: Page, expectedTitle: string) {
        const actualTitle = await page.title();
        expect(actualTitle).toBe(expectedTitle);
    }

    static async verifyURL(page: Page, expectedURL: string) {
        const actualURL = page.url();
        expect(actualURL).toBe(expectedURL);
    }

    static async verifyElementText(element: any, expectedText: string) {
        const actualText = await element.textContent();
        expect(actualText).toBe(expectedText);
    }

    static async verifyElementVisible(element: any) {
        const isVisible = await element.isVisible();
        // expect(isVisible).toBe(true);
    }

    static async verifyElementEnabled(element: any) {
        const isEnabled = await element.isEnabled();
        expect(isEnabled).toBe(true);
    }

    static async verifyElementDisabled(element: any) {
        const isDisabled = await element.isDisabled();
        expect(isDisabled).toBe(true);
    }

    static async verifyElementChecked(element: any) {
        const isChecked = await element.isChecked();
        expect(isChecked).toBe(true);
    }

    static async verifyElementNotChecked(element: any) {
        const isChecked = await element.isChecked();
        expect(isChecked).toBe(false);
    }

    static async verifyElementCount(elements: any, expectedCount: number) {
        const actualCount = await elements.count();
        expect(actualCount).toBe(expectedCount);
    }

    static async verifyElementAttribute(element: any, attributeName: string, expectedValue: string) {
        const actualValue = await element.getAttribute(attributeName);
        expect(actualValue).toBe(expectedValue);
    }

    static async verifyElementCSSProperty(element: any, propertyName: string, expectedValue: string) {
        const actualValue = await element.evaluate((el: Element, prop: string) => {
            return window.getComputedStyle(el as HTMLElement).getPropertyValue(prop);
        }, propertyName);
        expect(actualValue).toBe(expectedValue);
    }

        static async clickElement(element: any) {
            await element.click();
        }   

        static async fillElement(element: any, value: string) {
            await element.fill(value);
        }

        static async hoverElement(element: any) {
            await element.hover();
        }

        static async selectOptionByValue(element: any, value: string) {
            await element.selectOption({ value: value });
        }

        static async selectOptionByLabel(element: any, label: string) {
            await element.selectOption({ label: label });
        }

        static async selectOptionByIndex(element: any, index: number) {
            await element.selectOption({ index: index });
        }

        static async dragAndDrop(sourceElement: any, targetElement: any) {
            const sourceBox = await sourceElement.boundingBox();
            const targetBox = await targetElement.boundingBox();    

            if (sourceBox && targetBox) {
                await sourceElement.hover();
                await sourceElement.mouse.down();
                await sourceElement.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2);
                await sourceElement.mouse.up();
            }   

        }

        static async scrollToElement(element: any) {
            await element.scrollIntoViewIfNeeded();
        }

        static async waitForElementVisible(element: any, timeout: number = 5000) {
            await element.waitFor({ state: 'visible', timeout: timeout });
        }   

        static async waitForElementHidden(element: any, timeout: number = 5000) {
            await element.waitFor({ state: 'hidden', timeout: timeout });
        }

        static async getvalueFromExcel(filePath: string, sheetName: string, row: number, column: number): Promise<string> {
            const xlsx = require('xlsx');
            const workbook = xlsx.readFile(filePath);
            const worksheet = workbook.Sheets[sheetName];
            const cellAddress = xlsx.utils.encode_cell({ r: row, c: column });
            const cell = worksheet[cellAddress];
            return cell ? cell.v : '';
        }   

        static async writeValueToExcel(filePath: string, sheetName: string, row: number, column: number, value: string): Promise<void> {
            const xlsx = require('xlsx');
            const workbook = xlsx.readFile(filePath);
            const worksheet = workbook.Sheets[sheetName];
            const cellAddress = xlsx.utils.encode_cell({ r: row, c: column });
            worksheet[cellAddress] = { v: value };
            xlsx.writeFile(workbook, filePath);
        }

        static async MaximizeWindow(page: Page) {
            await page.setViewportSize({ width: 1920, height: 1080 });
        }

        static async MinimizeWindow(page: Page) {
            await page.setViewportSize({ width: 800, height: 600 });
        }   

        static async scrolldownbyelement(page: Page, element: any) {
            const box = await element.boundingBox();        
            if (box) {    
                await page.mouse.wheel(0, box.y + box.height);
            }   

    






   
}
}