import { Given, When } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";

Given("I click orders menu", async function (this: CustomWorld) {
    await this.page.getByTestId('ordersMenu').click();
    console.log('Orders menu clicked.');
});

When("I see orders page", async function (this: CustomWorld) {
    await this.page.goto('https://dev.gowinnie.store/orders', { waitUntil: 'load' });
    console.log('Orders menu clicked and navigated to orders page.');
});

When("I click cancel button in first order", async function (this: CustomWorld) {
  const cancelButtons = this.page.locator('[data-testid^="cancelOrderButton"]');
  await cancelButtons.first().waitFor({ state: 'visible' });
  const count = await cancelButtons.count();

  if (count === 0) {
    console.log('❌ No cancel buttons found. Skipping scenario...');
    this.skip();
    return;
  }

  await cancelButtons.first().click();
  console.log('✅ Cancel button in first order clicked.');
});

When("I see confirm modal cancel order", async function (this: CustomWorld) {
    if (this.shouldSkip) {
        return;
    }
    await this.page.getByTestId('confirm-modal').waitFor({ state: 'visible' });
    const modalVisible = await this.page.getByTestId('confirm-modal').isVisible();
    if (modalVisible) {
        console.log('Confirm modal cancel order is visible.');
    } else {
        throw new Error('Confirm modal cancel order is not visible.');
    }
});

When("I click confirm button modal cancel order", async function (this: CustomWorld) {
    if (this.shouldSkip) {
        return;
    }
    await this.page.getByTestId('confirm-cancel-order-button').click();
    console.log('Confirm button in modal cancel order clicked.');
});

When("I see success modal cancel order", async function (this: CustomWorld) {
    if (this.shouldSkip) {
        return;
    }
    await this.page.getByTestId('success-modal').waitFor({ state: 'visible' });
    const modalVisible = await this.page.getByTestId('success-modal').isVisible();
    if (modalVisible) {
        console.log('Success modal cancel order is visible.');
    } else {
        throw new Error('Success modal cancel order is not visible.');
    }
});

When("I click ok button modal cancel order", async function (this: CustomWorld) {
    if (this.shouldSkip) {
        return;
    }
    await this.page.getByTestId('success-close-button').click();
    console.log('OK button in modal cancel order clicked.');
});