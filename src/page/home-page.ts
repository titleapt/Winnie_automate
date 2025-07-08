import { Page } from "playwright";
import { expect } from "playwright/test";


export default class HomePage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    static async create(page: Page) {
        const homePage = new HomePage(page);
        return homePage;
    }

    async openProductMenu() { 
        const productsMenu = this.page.getByTestId('productsMenu')
            await expect(productsMenu).toBeVisible()
            await productsMenu.click()
    }
}