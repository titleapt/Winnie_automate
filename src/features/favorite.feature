Feature: Favorite

    Scenario: Customer can click icon heart and See product in favorite menu
        Given I open the login winnie page
        When I enter input information for login
        And I should select the delivery date page 
        Then I should see the landding page
        When I enter input search product 'โค้ก'
        And I click favorite on product "1005011"
        And I click favorite on product "3025031"
        And I click favorite menu
        Then should product "1005011"
        And should product "3025031"
        When I click unfavorite on product "1005011"
        And I click unfavorite on product "3025031"

        