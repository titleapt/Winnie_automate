Feature: Login to Winnie

    Scenario: Complete login flow as retailer
        Given I am logged in as a retailer
        Then I should see the landing page

    Scenario: Step-by-step retailer login process
        Given I open the login winnie page
        When I enter input information for login as a retailer
        And I click the sign in button
        And I select the tomorrow delivery date
        Then I should see the landing page

    Scenario: The user created an order by entering more than the maximum limit amount. The system must display a modal to inform and adjust it to the limit amount. The order can be created successfully.
        Given I choose the product
        When I input product maximun limit
        When I enter input information for login as a retailer
        And I click the sign in button
        And I select the tomorrow delivery date
        Then I should see the landing page

    @stockist
    Scenario: Complete login flow as wholesaler
        Given I am logged in as a wholesaler
        Then I should see the landing page

    Scenario: Step-by-step wholesaler login process
        Given I open the login winnie page
        When I enter input information for login as a wholesaler
        And I click the sign in button
        And I select first ship to address
        And I select the tomorrow delivery date
        Then I should see the landing page


