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
    await this.page.waitForTimeout(10000)
    const termsAndConditionsTitleEn = this.page.getByTestId('termsAndConsTitleEn')
    const termsAndConditionsTitleTh = this.page.getByTestId('termsAndConsTitleTh')

    const termsAndConditionsThVisible = await termsAndConditionsTitleTh.isVisible()
    const termsAndConditionsEnVisible = await termsAndConditionsTitleEn.isVisible()

    expect(termsAndConditionsThVisible || termsAndConditionsEnVisible).toBeTruthy()
})

Then('I should see the privacy policy page', async function (this: CustomWorld) {
    await this.page.waitForTimeout(10000)
    const privacyPolicyTitleEn = this.page.getByTestId('privacyPolicyTitleEn')
    const privacyPolicyTitleTh = this.page.getByTestId('privacyPolicyTitleTh')

    const isPrivacyPolicyEnVisible = await privacyPolicyTitleEn.isVisible()
    const isPrivacyPolicyThVisible = await privacyPolicyTitleTh.isVisible()

    expect(isPrivacyPolicyEnVisible || isPrivacyPolicyThVisible).toBeTruthy()
})

async function checkboxStatus(this: CustomWorld, expectedSrc: string) {
    await this.page.waitForTimeout(1000);
    const img = this.page.getByTestId('hamburgerSurveyConsentCheckbox').locator('img');
    await expect(img).toBeVisible();
    const src = await img.getAttribute('src');
    expect(src).toBe(expectedSrc);
}

Then('I should see checked survey checkbox', async function (this: CustomWorld) {
    await checkboxStatus.call(this,'assets/icons/check-box-true.svg')
})

When('I click checked survey checkbox', async function (this: CustomWorld) {
    const surveyCheckbox = this.page.getByTestId('hamburgerSurveyConsentCheckbox')
    await expect(surveyCheckbox).toBeVisible()
    await surveyCheckbox.click()
})

Then('I should see unchecked survey checkbox', async function (this: CustomWorld) {
    await checkboxStatus.call(this, 'assets/icons/check-box-false.svg')
})

When('I click survey checkbox', async function (this: CustomWorld) {
    const surveyConsentMenu = this.page.getByTestId('hamburgerSurveyConsentCheckbox')
    await expect(surveyConsentMenu).toBeVisible()
    await surveyConsentMenu.click()
})

When('I click consent button', async function (this: CustomWorld) {
    const consentButton = this.page.getByTestId('dualActionModalRightButton')
    await expect(consentButton).toBeVisible()
    await consentButton.click()
})

When('I click unconsent button', async function (this: CustomWorld) {
    const unconsentButton = this.page.getByTestId('dualActionModalLeftButton')
    await expect(unconsentButton).toBeVisible()
    await unconsentButton.click()
})