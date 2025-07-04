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
});

When("I add more product in cart", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('cartAddMoreProductButton')).toBeVisible()
    await this.page.getByTestId('cartAddMoreProductButton').click()
});

When("I click replace item button", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('dualActionModalLeftButton')).toBeVisible()
    await this.page.getByTestId('dualActionModalLeftButton').click()
});

When("I click keep & add button", async function (this:CustomWorld) {
    await expect(this.page.getByTestId('dualActionModalRightButton')).toBeVisible()
    await this.page.getByTestId('dualActionModalRightButton').click()
});

When("I click remove all product from cart flow reorder", async function (this: CustomWorld) {
  const confirmButton = this.page.getByTestId('confirm-button-จำนวนสินค้า');

  if ((await confirmButton.count()) > 0 && await confirmButton.isVisible()) {
    console.log('✅ Found confirm-button-จำนวนสินค้า. Clicking it first...');
    await confirmButton.click();
  } else {
    console.log('ℹ️ confirm-button-จำนวนสินค้า not found. Skipping...');
  }

  const removeAllButton = this.page.getByTestId('cartRemoveAllProductFromCartButton');
  await expect(removeAllButton).toBeVisible();
  await removeAllButton.click();
  console.log('🛒 Clicked cartRemoveAllProductFromCartButton');
});