Feature: View consent at hamburger menu
    Background:
        Given I open the login winnie page
        When I enter input information for login
        Then I should select the delivery date page 
        And I should see the landding page
        When I click hamburger menu

    Scenario: Customer recheck Terms and Conditions that previously consented
        And I click terms and condition
        Then I should see the terms and condition page

    Scenario: Customer recheck Privacy Policy that previously consented
        And I click privacy policy menu
        Then I should see the privacy policy page
