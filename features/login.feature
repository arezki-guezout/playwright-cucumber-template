Feature: login Feature
    Scenario: valid login
        Given je suis sur "https://www.saucedemo.com"
        When je saisi "standard_user" et "secret_sauce"
        And je click sur login
        Then je suis surredirige vers "https://www.saucedemo.com/inventory.html"