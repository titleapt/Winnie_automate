import { Then, When } from "@cucumber/cucumber"
import { expect } from "playwright/test"
import { CustomWorld } from "../support/world"

When('I click hamburger menu', async function (this: CustomWorld) {
    const hamburgerMenu = this.page.getByTestId('hamburgerMenu')
    await expect(hamburgerMenu).toBeVisible()
    await hamburgerMenu.click()
})

When('I click terms and condition', async function (this: CustomWorld) {
    const termsAndConditions = this.page.getByTestId('hamburgerTermsAndConsMenu')
    await expect(termsAndConditions).toBeVisible()
    await termsAndConditions.click()
})

When('I click privacy policy menu', async function (this: CustomWorld) {
    const privacyPolicyMenu = this.page.getByTestId('hamburgerPrivacyPolicyMenu')
    await expect(privacyPolicyMenu).toBeVisible()
    await privacyPolicyMenu.click()
})

Then('I should see the terms and condition page', async function (this: CustomWorld) {
    const termsAndConditionsTitleEn = this.page.getByTestId('termsAndConsTitleEn')
    const termsAndConditionsTitleTh = this.page.getByTestId('termsAndConsTitleTh')

    const termsAndConditionsThVisible = await termsAndConditionsTitleTh.isVisible()
    const termsAndConditionsEnVisible = await termsAndConditionsTitleEn.isVisible()

    expect(termsAndConditionsThVisible || termsAndConditionsEnVisible).toBeTruthy()
})

Then('I should see the privacy policy page', async function (this: CustomWorld) {
    const privacyPolicyTitleEn = this.page.getByTestId('privacyPolicyTitleEn')
    const privacyPolicyTitleTh = this.page.getByTestId('privacyPolicyTitleTh')

    const isPrivacyPolicyEnVisible = await privacyPolicyTitleEn.isVisible()
    const isPrivacyPolicyThVisible = await privacyPolicyTitleTh.isVisible()

    expect(isPrivacyPolicyEnVisible || isPrivacyPolicyThVisible).toBeTruthy()
})