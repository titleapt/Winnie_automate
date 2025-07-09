import { Page } from 'playwright'
import { format } from 'date-fns'
import { config } from '../config'
import { setDefaultTimeout } from '@cucumber/cucumber'

setDefaultTimeout(60000)

export class AuthHelper {
    constructor(private page: Page) {}

    async gotoLoginPage() {
        await this.page.goto(config.baseUrl, {
            waitUntil: 'load',
            timeout: 30000
        })
    }
    
    async enterCredentials(username: string, password: string) {
        await this.page.getByRole('textbox', { name: 'Username or email' }).fill(username)
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password)
    }

    async clickSignIn() {
        await this.page.getByRole('button', { name: 'Sign In' }).click()
    }
    
    async selectTomorrowDeliveryDate() {
        const tomorrow = format(new Date(Date.now() + 86400000), 'yyyy-MM-dd')
        const testId = `selectReceivingDateReceivingDateText-${tomorrow}`
        const confirmButton = this.page.getByTestId('confirm-button-ยืนยันการสั่งซื้อเพิ่มเติม')
        await this.page.waitForSelector('[data-testid="selectReceivingDateTitle"]', {
            timeout: 15000,
            state: 'visible'
        })
        await this.page.waitForSelector(`[data-testid="${testId}"]`, { 
            timeout: 15000,
            state: 'visible'
        })
        await this.page.getByTestId(testId).click()
        await this.page.waitForTimeout(1000); 

        if (await confirmButton.isVisible()) {
            await confirmButton.click();
        } else {
        // ไม่เจอปุ่ม ยืนยัน → รอหน้าถัดไป
            await this.page.waitForSelector('[data-testid="productsMenu"]', { 
                timeout: 15000,
                state: 'visible'
            });
        }
        await this.page.waitForTimeout(1000); 
    }

    async selectShippingAddress() {
        await this.page.waitForSelector('[data-testid="shippingAddressContainer"]', {
            state: 'visible'
        })
        await this.page.locator('[data-testid^="shippingAddressContainer-"]').first().click()
    }
    
    async completeLoginAsRetailer() {
        const { username, password } = config.credentials.retailer
        await this.gotoLoginPage()
        await this.enterCredentials(username, password)
        await this.clickSignIn()
        await this.selectTomorrowDeliveryDate()
    }

    async completeLoginAsWholesaler() {
        const { username, password } = config.credentials.wholesaler
        await this.gotoLoginPage()
        await this.enterCredentials(username, password)
        await this.clickSignIn()
        await this.selectShippingAddress()
        await this.selectTomorrowDeliveryDate()
    }
}