import { Given,setDefaultTimeout,Then, When } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import { expect } from '@playwright/test'
import { config } from '../config'

// For features that need a logged-in user
Given('I am logged in as a retailer', async function (this: CustomWorld) {
    await this.auth.completeLoginAsRetailer()
})

Given('I am logged in as a wholesaler', async function (this: CustomWorld) {
    await this.auth.completeLoginAsWholesaler()
})

// For testing the login process itself (login.feature)
Given('I open the login winnie page', async function (this: CustomWorld) {
    await this.auth.gotoLoginPage()
})

When('I enter input information for login as a retailer', async    function (this: CustomWorld) {
    const { username, password } = config.credentials.retailer
    await this.auth.enterCredentials(username, password)
})

When('I click the sign in button', async function (this: CustomWorld) {
    await this.auth.clickSignIn()
})

When('I select the tomorrow delivery date', async function (this: CustomWorld) {
    await this.auth.selectTomorrowDeliveryDate()
})

Then('I should see the landing page', async function (this: CustomWorld) {
    await expect(this.page.getByTestId('productsMenu')).toHaveText('สินค้า')
})

When('I enter input information for login as a wholesaler', async    function (this: CustomWorld) {
    const { username, password } = config.credentials.wholesaler
    await this.auth.enterCredentials(username, password)
})

When('I select first ship to address', async function (this:CustomWorld) {
    await this.auth.selectShippingAddress()
})