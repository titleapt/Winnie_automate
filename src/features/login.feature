Feature: Login to Winnie

    Scenario: Successful login
        Given I open the login winnie page
        When I enter input information for login
        Then I should select the delivery date page 
        Then I should see the landding page