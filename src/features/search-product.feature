Feature: Search Product

    Background:
        Given I am logged in as a retailer

    Scenario: Search product in category
        Given I click search bar
        When I input 'cake' in search bar
        And I see 'No products found'
        And I click 'x' for delete search key
        And I input 'โค้ก' in search bar
        Then I see all product have a key work 'โค้ก'

    Scenario: Search product in category 'น้ำทิพย์'
        Given I click category 'น้ำทิพย์' button
        When I input 'โค้ก' in search bar
        And I see all product have a key work 'โค้ก'
        And I click 'x' for delete search key
        Then I see all product have a key work 'น้ำทิพย์'

    Scenario: Search product in promotion
        Given I click promotion menu
        When I input 'มินิทเมด' in search bar
        Then I see 'No products found'

    Scenario: Search product in favorite
        Given I click favorite menu
        When I input 'น้ำทิพย์' in search bar
        And I see 'No products found'
        And I click 'x' for delete search key
        And I input 'มินิทเมด' in search bar
        Then I see all product have a key work 'มินิทเมด'