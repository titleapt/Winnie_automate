
Feature: Cancel Order

    Background:
        Given I am logged in as a retailer

    Scenario: Cancel order
        Given I click orders menu
        When I see orders page
        And I click cancel button in first order
        Then I see confirm modal cancel order