Feature: Reorder

    Background:
        Given I am logged in as a retailer

    Scenario: Reorder
        Given I clear cart in cart page 
        When I click orders menu
        And I see orders page
        And I click reorder button in first order
        And I click confirm delivery date button
        And I click go to cart button
        Then I should see product in cart

        When I click remove all product from cart flow reorder
        And I click confirm remove all product from cart flow reorder

    Scenario: Reorder replace item
        Given I clear cart in cart page
        When I click orders menu
        And I see orders page
        And I click reorder button in first order
        And I click confirm delivery date button
        And I click go to cart button
        Then I should see product in cart

        When I add more product in cart
        And I click orders menu
        And I click reorder button in first order
        And I click confirm delivery date button
        And I click replace item button
        Then I should see product in cart

        When I click remove all product from cart flow reorder
        And I click confirm remove all product from cart flow reorder

    Scenario: Reorder keep & add
        Given I clear cart in cart page
        When I click orders menu
        And I see orders page
        And I click reorder button in first order
        And I click confirm delivery date button
        And I click go to cart button
        Then I should see product in cart 

        When I add more product in cart
        And I click orders menu
        And I click reorder button in first order
        And I click confirm delivery date button
        And I click keep & add button
        Then I should see product in cart

        When I click remove all product from cart flow reorder
        And I click confirm remove all product from cart flow reorder