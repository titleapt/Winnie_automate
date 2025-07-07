Feature: Create New Cart Wholesaler

    Background:
        Given I am logged in as a wholesaler

    Scenario: User created an order by entering more than the maximum limit amount. The system must display a modal to inform .
        Given I clear cart in cart page as a wholesaler
        When I click the product as a wholesaler
        Then I should see modal credit is over in cart page as a wholesaler
        Then I delete product in cart as a wholesaler

    Scenario: User can edit delivery date before confirm order.
        Given I clear cart in cart page as a wholesaler
        When I click the product as a wholesaler
        Then I should chnage delivery date in cart page as a wholesaler
        Then I delete product in cart as a wholesaler
