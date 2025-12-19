Feature: The Internet Guinea Pig Website

  Scenario Outline: As a user, I can log into the secure area

    Given I am on the login page
    And I store the value of "//h2[text()='Login Page']" as "text"
    When I login with <username> and <password>
    Then I should see a flash message saying <message>
    And I see the map value of "text" as "Login Page"

    Examples:
      | username | password             | message                        |
      | tomsmith | SuperSecretPassword! | You logged into a secure area! |
      | foobar   | barfoo               | Your username is invalid!      |
