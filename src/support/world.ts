import { Browser, Page, chromium } from 'playwright'
import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber'

export class CustomWorld extends World {
    browser!: Browser
    page!: Page

    constructor(options: IWorldOptions) {
        super(options)
    }

    async launchBrowser() {
        this.browser = await chromium.launch({ headless: false })
        const context = await this.browser.newContext()
        this.page = await context.newPage()
    }

    async closeBrowser() {
        if (this.page) {
            await this.page.close()
        }
        if (this.browser) {
            await this.browser.close()
        }
    }
}

setWorldConstructor(CustomWorld)
