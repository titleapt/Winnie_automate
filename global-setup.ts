import { chromium, FullConfig } from '@playwright/test';
import path from 'path';

async function loginAs(role: 'retailer' | 'whosaler',username: string, password: string, pathToSave: string) {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://dev.gowinnie.store/');

    await page.getByRole('textbox', { name: 'Username or email' }).fill('retailer_automate_test');
    await page.getByRole('textbox', { name: 'Password' }).fill('P@ssw0rd');
    await page.getByRole('button', { name: 'Sign In' }).click();

    await page.waitForSelector('[data-testid="selectReceivingDateTitle"]');
    await context.storageState({ path: pathToSave });
    await browser.close();
}

async function globalSetup() {
    await loginAs('retailer', 'retailer_automate_test', 'P@ssw0rd', path.join(__dirname, 'storage/admin.json'));
    await loginAs('whosaler', 'stockist_automate_test', 'P@ssw0rd', path.join(__dirname, 'storage/user.json'));
}

export default globalSetup;
