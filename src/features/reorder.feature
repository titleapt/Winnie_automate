Feature: Reorder

    Background:
        Given I am logged in as a retailer

    Scenario: Reorder
        Given I click orders menu
        When I see orders page
        And I click reorder button in first order
        And I click confirm delivery date button
        And I click go to cart button
        Then I should see product in cart

        When I click remove all product from cart
        And I click confirm remove all product from cart flow reorder