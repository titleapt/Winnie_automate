Feature: Favorite

    Scenario: Customer can click icon heart and See product in favorite menu
        Given I open the login winnie page
        When I enter input information for login
        Then I should select the delivery date page 
        Then I should see the landding page
        When I enter input search product
        When I click favorite on product
        When I click favorite on product 2
        When I click favorite menu
        Then See product
        Then See product 2
        When I click favorite on product
        When I click favorite on product 2

        