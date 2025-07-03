import { Given,When,Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import { expect } from '@playwright/test'

Given('I clear cart in cart page', async function (this: CustomWorld) {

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
            
            await this.page.waitForTimeout(2000); // รอให้แน่ใจว่าตะกร้าว่าง
            await this.page.getByRole('button', { name: 'ยืนยัน', exact: true }).click();
            await this.page.getByRole('img', { name: 'Winnie Logo' }).click();
        } else {
            console.log('🧺 ตะกร้าว่างอยู่แล้ว ไม่ต้องลบ')
        }
        await this.page.getByRole('img', { name: 'Winnie Logo' }).click();
        console.log('✅ เคลียร์ตะกร้าเสร็จ')
    
});

When('I click the product', async function (this: CustomWorld) {
    console.log('i will choose the product');
    await this.page.waitForSelector('[data-testid="productsMenu"]');
    await this.page.getByTestId('productsMenu').click();
    await this.page.getByTestId('input-quatity-product-1002041').fill('250');
    await this.page.getByTestId('product-card-1002041').getByTestId('add-to-cart-button').click();
    console.log('✅ กดเพิ่มสินค้าลงในตะกร้า');
});

Then('I input product maximun limit', async function (this: CustomWorld) {
    console.log('✅ รอให้แน่ใจว่ามีการแสดง modal จำนวนสินค้า');
    await this.page.waitForSelector('[data-testid="modal-title-จำนวนสินค้า"]', {timeout: 10000});
    await expect(this.page.getByTestId('modal-title-จำนวนสินค้า')).toHaveText('จำนวนสินค้า');
    await this.page.getByTestId('confirm-button-จำนวนสินค้า').click();
    await expect(this.page.getByTestId('cartBadgeText')).toHaveText('250');
    await this.page.getByTestId('favoriteMenu').click();
    await this.page.getByTestId('product-card-1002041').getByTestId('add-to-cart-button').click();
    await this.page.getByTestId('confirm-button-จำนวนสินค้า').click();
});

Then('I should see list product and confirm order button', async function (this: CustomWorld) {
    await this.page.getByTestId('cartBadgeText').click();
    await this.page.waitForTimeout(2000);
    console.log('✅ รอให้แน่ใจว่ามีการแสดงสินค้าในตะกร้า');
    await expect(this.page.getByTestId('cartItem-0')).toBeVisible({ timeout: 2000 });
    console.log('✅ รอให้แน่ใจว่ามีการแสดงปุ่ม submit');
    await expect(this.page.getByTestId('cartConfirmOrderButton')).toBeVisible({ timeout: 2000 });
});

Then('I delete product in cart', async function (this: CustomWorld) {
    await this.page.getByTestId('cartRemoveAllProductFromCartButton').click();
    await this.page.waitForTimeout(2000); 
    await this.page.getByRole('button', { name: 'ยืนยัน', exact: true }).click();
    await this.page.getByRole('img', { name: 'Winnie Logo' }).click();
    console.log('✅ completed delete product in cart');
});