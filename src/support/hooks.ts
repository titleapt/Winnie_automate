import { Before, After } from '@cucumber/cucumber'
import { CustomWorld } from './world'

Before(async function (this: CustomWorld) {
    await this.launchBrowser()  
})

After(async function (this: CustomWorld) {
  console.log('Closing browser...')
  await this.closeBrowser()
  console.log('Browser closed.')
})
