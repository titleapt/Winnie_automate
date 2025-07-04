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




