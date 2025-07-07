import { Browser, Page, chromium } from 'playwright'
import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber'
import { AuthHelper } from './auth'

export class CustomWorld extends World {
    browser!: Browser
    page!: Page
    auth!: AuthHelper
    shouldSkip = false;

    skip = () => {
        this.shouldSkip = true;
    }

    constructor(options: IWorldOptions) {
        super(options)
    }

    // Browser Management
    async launchBrowser() {
        this.browser = await chromium.launch({ 
            headless: false,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-accelerated-2d-canvas',
                '--no-first-run',
                '--no-zygote',
                '--disable-gpu',
                '--disable-web-security',
                '--disable-features=VizDisplayCompositor'
            ]
        })
        const context = await this.browser.newContext({
            viewport: { width: 1280, height: 720 },
            ignoreHTTPSErrors: true,
            javaScriptEnabled: true,
            bypassCSP: true,
        })
        this.page = await context.newPage()

        // Initialize helpers
        this.auth = new AuthHelper(this.page)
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
