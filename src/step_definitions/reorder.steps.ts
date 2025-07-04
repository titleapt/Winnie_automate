import { When } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { expect } from "playwright/test";

When("I click reorder button in first order", async function (this: CustomWorld) {
    const reorderButtons = this.page.locator('[data-testid^="ordersReorderButton"]');
    await reorderButtons.first().waitFor({ state: 'visible' });
    const count = await reorderButtons.count();

    if (count === 0) {
        console.log('❌ No reorder buttons found. Skipping scenario...');
        this.skip();
        return;
    }

    await reorderButtons.first().click();
    console.log('✅ Reorder button in first order clicked.');
});

When("I click confirm remove all product from cart flow reorder", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('confirm-clear-cart-button')).toBeVisible()
    await this.page.getByTestId('confirm-clear-cart-button').click()
})