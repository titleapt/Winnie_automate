Feature: Create New Cart

    Background:
        Given I am logged in as a retailer

    Scenario: User created an order by entering more than the maximum limit amount. The system must display a modal to inform and adjust it to the limit amount.
        Given I clear cart in cart page
        When I click the product
        Then I input product maximun limit
        Then I should see list product and confirm order button
        Then I delete product in cart