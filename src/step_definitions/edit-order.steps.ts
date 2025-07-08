import { Given,When,Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import { expect } from '@playwright/test'

When("I click edit button in first order", async function (this: CustomWorld) {
    const editButtons = this.page.locator('[data-testid^="editOrder"]');
    await editButtons.first().waitFor({ state: 'visible' });
    const count = await editButtons.count();

    if (count === 0) {
        console.log('❌ No edit buttons found. Skipping scenario...');
        this.skip();
        return;
    }

    await editButtons.first().click();
    await this.page.waitForTimeout(3000); // Wait for 1 second to ensure the page is fully loaded
    console.log('✅ Edit button in first order clicked.');
});

When("I click confirm delivery date button", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('ConfirmDeliveryDateButton')).toBeVisible()
    await this.page.getByTestId('ConfirmDeliveryDateButton').click()
})

When("I click go to cart button", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('confirm-button-เพิ่มสินค้า')).toBeVisible()
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId('confirm-button-เพิ่มสินค้า').click()
})

Then("I should see product in cart", async function (this:CustomWorld) {
    const cartItems = this.page.locator('[data-testid^="cartItem"]');
    console.log('pukan1');
    await expect(cartItems.first()).toBeVisible()
})

When("I click remove all product from cart", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('cartRemoveAllProductFromCartButton')).toBeVisible()
    await this.page.getByTestId('cartRemoveAllProductFromCartButton').click()
})

When("I click confirm remove all product from cart", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('dualActionModalRightButton')).toBeVisible()
    await this.page.getByTestId('dualActionModalRightButton').click()
})

Then("I should see editing label", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('EditingOrderLabel')).toBeVisible()
})

Then("I should see cancel editing button", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('CancelEditingOrderButton')).toBeVisible()
})