import { Given } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'

Given('I open the Google homepage', async function (this: CustomWorld) {
    if (!this.page) {
        throw new Error('Page not initialized. Did you forget to launch browser in Before hook?')
    }

    console.log('Navigating to Google...')
    await this.page.goto('https://www.google.com', { timeout: 15000 }) 
    console.log('Navigation completed.')
})
