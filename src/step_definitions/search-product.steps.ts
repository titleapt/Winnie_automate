import { Given, Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { expect } from "playwright/test";

Given('I click search bar', async function (this: CustomWorld) {
    await this.page.getByTestId('searchProductsTextbox').click();
    await this.page.goto('https://dev.gowinnie.store/products', { waitUntil: 'load' });
    console.log('Search bar clicked and navigated to products page.');
});

Given("I click category 'น้ำทิพย์' button", async function (this: CustomWorld) {
    await this.page.getByTestId('categoriesMenu-Namthip').click();
    console.log('Category "น้ำทิพย์" button clicked.');
});

Given("I click promotion menu", async function (this: CustomWorld) {
    await this.page.getByTestId('promotionMenu').click();
    console.log('Promotion menu clicked.');
});

When("I input 'cake' in search bar", async function (this: CustomWorld) {
    await this.page.getByTestId('searchProductsTextbox').fill('cake');
    await expect(this.page.getByTestId('searchProductsTextbox')).toHaveValue('cake');
});

When("I see 'No products found'", async function (this: CustomWorld) {
    await expect(this.page.getByTestId('noProductFound')).toBeVisible();
});

When("I click 'x' for delete search key", async function (this: CustomWorld) {
    await this.page.getByTestId('searchCancelButton').click();
    console.log('Search key cleared.');
});

When("I input 'โค้ก' in search bar", async function (this: CustomWorld) {
    await this.page.getByTestId('searchProductsTextbox').fill('โค้ก');
    await expect(this.page.getByTestId('searchProductsTextbox')).toHaveValue('โค้ก');
});

When("I input 'มินิทเมด' in search bar", async function (this: CustomWorld) {
    await this.page.getByTestId('searchProductsTextbox').fill('มินิทเมด');
    await expect(this.page.getByTestId('searchProductsTextbox')).toHaveValue('มินิทเมด');
});

When("I input 'น้ำทิพย์' in search bar", async function (this: CustomWorld) {
    await this.page.getByTestId('searchProductsTextbox').fill('น้ำทิพย์');
    await expect(this.page.getByTestId('searchProductsTextbox')).toHaveValue('น้ำทิพย์');
});

Then("I see all product have a key work 'โค้ก'", async function (this: CustomWorld) {
    const products = await this.page.getByTestId('product-card-1005011').all();
    for (const product of products) {
        const title = await product.getByTestId('productName').textContent();
        await expect(title).toContain('โค้ก');
    }
});

Then("I see all product have a key work 'น้ำทิพย์'", async function (this: CustomWorld) {
    const products = await this.page.getByTestId('product-card-3150101').all();
    for (const product of products) {
        const title = await product.getByTestId('productName').textContent();
        await expect(title).toContain('น้ำทิพย์');
    }
});

Then("I see all product have a key work 'มินิทเมด'", async function (this: CustomWorld) {
    const products = await this.page.getByTestId('product-card-2112111').all();
    for (const product of products) {
        const title = await product.getByTestId('productName').textContent();
        await expect(title).toContain('มินิทเมด');
    }
});