@edit-order
Feature: Edit Order

    Background:
        Given I am logged in as a retailer

    Scenario: change delivery date and shipping address
        Given I clear cart in cart page 
        When I click orders menu
        And I see orders page
        And I click edit button in first order
        And I click confirm delivery date button
        And I click go to cart button
        Then I should see product in cart
        And I should see editing label
        And I should see cancel editing button
        When I click remove all product from cart
        And I click confirm remove all product from cart
        
