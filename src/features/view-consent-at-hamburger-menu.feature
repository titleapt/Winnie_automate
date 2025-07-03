Feature: View consent at hamburger menu
    Background:
        Given I am logged in as a retailer
        When I click hamburger menu

    Scenario: Customer rechecks Terms and Conditions that previously consented
        And I click terms and condition
        Then I should see the terms and condition page

    Scenario: Customer rechecks Privacy Policy that previously consented
        And I click privacy policy menu
        Then I should see the privacy policy page

    Scenario: Customer rechecks survey that previously consented
        Then 