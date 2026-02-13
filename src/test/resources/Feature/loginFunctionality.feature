@login
Feature: To validate login functionality in Facebook application


	
	@valid @sanity
  Scenario: Validate the login by using valid credentials
    
    When User have to enter the url for facebook login
    When User have to enter the valid username and password
      | Username | Phone    | Email              | Password |
      | Ragu     | 56829293 | Ragu123@gmail.com  | 123@#$   |
      | Kavin    |  7327839 | Kavin123@gmail.com | KK-192   |
      | Babu     |  9382489 | BK-1233            | IIU(93)  |
    And User have to click the login button
    
	@invalid
    Scenario: Validate the login by using Invalid credentials
  
    When User have to enter the url for facebook login
    When User have to enter the valid username and invalid password
    And User have to click the login button
    
    
    @invalid
    Scenario: Validate the login by using Invalid credentials
   
    When User have to enter the url for facebook login
    When User have to enter the valid invalid username and invalid password
    And User have to click the login button
 
    