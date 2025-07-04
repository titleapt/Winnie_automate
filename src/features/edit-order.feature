@edit-order
Feature: Edit Order

    Background:
        Given I am logged in as a retailer

    Scenario: change delivery date and shipping address
        Given I click orders menu
        When I see orders page
        And I click edit button in first order
