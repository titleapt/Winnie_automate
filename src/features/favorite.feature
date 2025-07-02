Feature: Favorite
   Background:
        Given I open the login winnie page
        When I enter input information for login
        Then I should select the delivery date page 
        And I should see the landding page

    Scenario: Customer can click icon heart and See product in favorite menu
        When I click product menu
        And I enter input search product 'โค้ก'
        And I click favorite on product "1005011"
        And I click favorite on product "3025031"
        And I click favorite menu
        Then should product "1005011" 
        And should product "3025031"
    
    Scenario: Customer can unFavorite product in favirite menu
        And I click favorite menu
        Then should product "1005011" 
        And should product "3025031"
        When I click unfavorite on product "1005011" 
        When I click unfavorite on product "3025031" 
    