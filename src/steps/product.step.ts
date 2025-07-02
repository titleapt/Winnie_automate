import { Given,When,Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import { expect } from '@playwright/test'
import { format } from 'date-fns';

When('I enter input search product', async function (this: CustomWorld) {
    await this.page.getByTestId("searchProductsTextbox").fill('โค้ก');
    await this.page.locator('app-search-bar div').click();
    await expect(this.page.getByTestId('searchProductsTextbox')).toHaveValue('โค้ก');
})

When('I click favorite on product', async function (this: CustomWorld) {
    await expect(this.page.getByTestId('product-card-3025031')).toBeVisible()
    await this.page.getByTestId('favorite-button-3025031').click()    
})

When('I click favorite on product 2', async function (this: CustomWorld) {
    await expect(this.page.getByTestId('product-card-1005011')).toBeVisible()
    await this.page.getByTestId('favorite-button-1005011').click()    
})

When('I click favorite menu', async function (this: CustomWorld) {
    await this.page.getByTestId('favoriteMenu').click()       
})

Then('See product', async function (this: CustomWorld) {
    await expect(this.page.getByTestId('product-card-1005011')).toBeVisible()
})

Then('See product 2', async function (this: CustomWorld) {
    await expect(this.page.getByTestId('product-card-3025031')).toBeVisible()
})




