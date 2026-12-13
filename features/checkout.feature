Feature: Kerbwise checkout
  As a customer of Fern & Thistle
  I want the checkout to apply prices and order rules correctly
  So that I can place an order with confidence

  Background:
    Given the checkout page is open

  Scenario: Complete an order and confirm the exact total
    Given the customer adds 1 "Gift hamper" to the cart
    And the customer adds 1 "Peony bouquet" to the cart
    Then the checkout total is "£230.00"
    When the customer enters valid contact details
    And the customer submits the order
    Then the confirmation thanks "Alice Okafor"
    And the confirmation shows order number "1001" and status "paid"
    And the confirmation total is "GBP 230.00"

  Scenario: Apply the WELCOME10 promotion once
    Given the customer adds 1 "Gift hamper" to the cart
    And the customer adds 1 "Peony bouquet" to the cart
    When the customer applies promo code "WELCOME10"
    Then the discount is "£21.00"
    And the checkout total is "£209.00"

  Scenario: Enforce stock and the minimum order amount
    When the customer attempts to add 4 "Gift hamper" items
    Then the cart quantity is "3"
    And the stock warning says "Only 3 left"
    When the customer removes the hamper and adds 2 "Loose leaf tea" items
    And the customer enters valid contact details
    And the customer submits the order
    Then the minimum-order error is shown
    And no order confirmation is shown
