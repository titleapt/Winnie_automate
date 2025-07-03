
Feature: Cancel Order

    Background:
        Given I am logged in as a retailer

    Scenario: Cancel order
        Given I click orders menu
        When I see orders page
        And I click cancel button in first order
        And I see confirm modal cancel order
        And I click confirm button modal cancel order
        And I see success modal cancel order
        And I click ok button modal cancel order
        Then I see orders page
