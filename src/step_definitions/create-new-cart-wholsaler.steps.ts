import { Given,When,Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import { expect } from '@playwright/test'
import { format } from 'date-fns';

Given('I clear cart in cart page as a wholesaler', async function (this: CustomWorld) {

        const cartBadge = this.page.getByTestId('cartBadgeText');
        const cartMenu = this.page.getByTestId('cartMenu');

        if (await cartBadge.isVisible({ timeout: 1000 })) {
            console.log('🛒 มีสินค้าในตะกร้า → คลิก cartBadgeText');
            await cartBadge.click();
        } else if (await cartMenu.isVisible({ timeout: 1000 })) {
            console.log('🧺 ตะกร้าว่าง → คลิก cartMenu');
        await cartMenu.click();
        } else {
            throw new Error('❌ ไม่พบปุ่มตะกร้าใด ๆ บนหน้า');
        }
    
        const removeAllVisible = await this.page
            .locator('[data-testid="cartRemoveAllProductFromCartButton"]')
            .isVisible({ timeout: 3000 });
        if (removeAllVisible) {
            console.log('🛒 พบสินค้าที่ต้องลบในตะกร้า');
            await this.page.getByText('ลบสินค้าทั้งหมด').click();
            await this.page.getByTestId('confirm-clear-cart-button').click();
            await this.page.waitForTimeout(2000); 

        } else {
            console.log('🧺 ตะกร้าว่างอยู่แล้ว ไม่ต้องลบ')
        }
        await this.page.getByTestId('winnie-logo-type2').click();
        console.log('✅ เคลียร์ตะกร้าเสร็จ')
    
});

When('I click the product as a wholesaler', async function (this: CustomWorld) {
    console.log('i will choose the product');
    await this.page.waitForSelector('[data-testid="productsMenu"]');
    await this.page.getByTestId('categoriesMenu-PET 450 ml').click();
    await this.page.getByTestId('input-quatity-product-3025031').fill('300');
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId('product-card-3025031').getByTestId('add-to-cart-button').click();
    console.log('✅ กดเพิ่มสินค้าลงในตะกร้า');
});

Then('I should see modal credit is over in cart page as a wholesaler', async function (this: CustomWorld) {
    console.log('✅ รอให้แน่ใจว่ามีการแสดง modal เกินเครดิตในตะกร้า');
    await this.page.getByTestId('cartBadgeText').click();
    await this.page.waitForTimeout(2000);
    console.log('✅ รอให้แน่ใจว่ามีการแสดงสินค้าในตะกร้า');
    await expect(this.page.getByTestId('cartItem-0')).toBeVisible({ timeout: 2000 });
    console.log('✅ รอให้แน่ใจว่ามีการแสดงปุ่ม submit');
    await expect(this.page.getByTestId('cartConfirmOrderButton')).toBeVisible({ timeout: 2000 });
    await this.page.getByTestId('cartConfirmOrderButton').click();
    console.log('✅ ต้องแสดวง modal เกินเครดิต');
    await expect(this.page.getByText('เกินวงเงินเครดิต')).toBeVisible();
    await this.page.getByTestId('dualActionModalLeftButton').click();

});

Then('I should chnage delivery date in cart page as a wholesaler', async function (this: CustomWorld) {
    const dayAfterTomorrow = format(new Date(Date.now() + 2 * 86400000), 'yyyy-MM-dd')
    await this.page.getByTestId('cartBadgeText').click();
    await this.page.waitForTimeout(1000);
    console.log('✅ รอให้แน่ใจว่ามีการแสดงสินค้าในตะกร้า');
    await this.page.getByTestId('cartEditDeliveryInformationButton').click();
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId('selectionShippingAddressContainer-506716696').click();
    await this.page.getByTestId('ConfirmShipToButton').click();
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId(`selectReceivingDateReceivingDateTextOfEdit-${dayAfterTomorrow}`).click();
    await this.page.getByTestId('ConfirmDeliveryDateButton').click();
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId('confirm-button-เลือกวันที่').click();
    await expect(this.page.getByTestId('cartReceivingDateText')).toBeVisible({ timeout: 2000 });
});

Then('I delete product in cart as a wholesaler', async function (this: CustomWorld) {
    await this.page.getByTestId('cartRemoveAllProductFromCartButton').click();
    await this.page.waitForTimeout(1000); 
    await this.page.getByRole('button', { name: 'ยืนยัน', exact: true }).click();
    await this.page.getByRole('img', { name: 'Winnie Logo' }).click();
    console.log('✅ completed delete product in cart');
});
