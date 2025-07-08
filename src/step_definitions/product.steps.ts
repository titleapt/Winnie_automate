import { When,Then, setDefaultTimeout } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import { expect } from '@playwright/test'

When('I click product menu', async function (this: CustomWorld) {
    const productsMenu = this.page.getByTestId('productsMenu')
    await expect(productsMenu).toBeVisible()
    await productsMenu.click()
})

When('I enter input search product {string}', async function (this: CustomWorld, productName: string) {
    await this.page.getByTestId("searchProductsTextbox").fill(productName);
    await this.page.locator('app-search-bar div').click();
    await expect(this.page.getByTestId('searchProductsTextbox')).toHaveValue(productName);
})

async function clickFavoriteButton(this: CustomWorld, productCode: string, expectedSrc: string) {
    await expect(this.page.getByTestId(`product-card-${productCode}`)).toBeVisible();
    const img = this.page.getByTestId(`favorite-button-${productCode}`).locator('img');
    await expect(img).toBeVisible();
    const src = await img.getAttribute('src');
    expect(src).toBe(expectedSrc);
    await this.page.getByTestId(`favorite-button-${productCode}`).click();
    await this.page.waitForTimeout(1000);
}

When('I click favorite on product {string}', async function (this: CustomWorld, productCode: string) {
    await clickFavoriteButton.call(this, productCode, 'assets/icons/UnFavorite.svg');
})

When('I click unfavorite on product {string}', async function (this: CustomWorld, productCode: string) {
    await clickFavoriteButton.call(this, productCode, 'assets/icons/IsFavorite.svg');
})

When('I click favorite menu', async function (this: CustomWorld) {
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId('favoriteMenu').click()       
})

Then('should product {string}', async function (this: CustomWorld, productCode: string) {
    await expect(this.page.getByTestId(`product-card-${productCode}`)).toBeVisible()
})




