import { Given,When,Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import { expect } from '@playwright/test'
import { format } from 'date-fns';


Given('I open the login winnie page', async function (this: CustomWorld) {
    await this.page.goto('https://dev.gowinnie.store/',{ waitUntil: 'load' }) 
    console.log('Navigation completed.')
})

When('I enter input information for login', async function (this: CustomWorld) {
    await this.page.getByRole('textbox', { name: 'Username or email' }).fill('retailer_automate_test');
    await this.page.getByRole('textbox', { name: 'Password' }).fill('P@ssw0rd');
})

When('I should select the delivery date page', async function (this: CustomWorld) {
    await this.page.getByRole('button', { name: 'Sign In' }).click();
})

Then('I should see the landding page', async function (this: CustomWorld) {
    const tomorrow = format(new Date(Date.now() + 86400000), 'yyyy-MM-dd'); 

    await this.page.waitForSelector('[data-testid="selectReceivingDateTitle"]');
    const testId = `selectReceivingDateReceivingDateText-${tomorrow}`;    
    await this.page.getByTestId(testId).click();
    await expect(this.page.getByTestId('productsMenu')).toHaveText('สินค้า')
})