Feature: Login to Winnie

    Scenario: Complete login flow as retailer
        Given I am logged in as a retailer
        Then I should see the landing page

    Scenario: Step-by-step login process
        Given I open the login winnie page
        When I enter input information for login as a retailer
        And I click the sign in button
        And I select the tomorrow delivery date
        Then I should see the landing page