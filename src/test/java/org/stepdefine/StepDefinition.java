package org.stepdefine;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import org.openqa.selenium.By;
import org.pojos.POJOLogin;
import org.reuse.BaseClass;

import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;

public class StepDefinition extends BaseClass {

	@Given("User have to open browser")
	public void user_have_to_open_browser() {
		openChrome();
	}

	@When("User have to enter the url for facebook login")
	public void user_have_to_enter_the_url_for_facebook_login() {
		launchUrl("https://www.facebook.com/");
	}

	@Then("User close the browser")
	public void user_close_the_browser() {
		driver.close();
	}

	@When("User have to click the login button")
	public void user_have_to_click_the_login_button() {
		POJOLogin p = new POJOLogin();
		p.getLgnBtn().click();
	}

	@When("User have to enter the {string} and {string}")
	public void user_have_to_enter_the_and(String email, String password) {
		POJOLogin p = new POJOLogin();
		p.getEmailTxt().sendKeys(email);
		p.getPassTxt().sendKeys(password);
	}

	@When("User have to enter the valid username and password")
	public void user_have_to_enter_the_valid_username_and_password(io.cucumber.datatable.DataTable d) {
		List<Map<String, String>> mp = d.asMaps();
		POJOLogin p = new POJOLogin();
		p.getEmailTxt().sendKeys(mp.get(2).get("Username"));
		p.getPassTxt().sendKeys(mp.get(0).get("Email"));

	}
	
	@When("User have to enter the valid username and invalid password")
	public void user_have_to_enter_the_valid_username_and_invalid_password() {
		POJOLogin p = new POJOLogin();
		p.getEmailTxt().sendKeys("Java");
		p.getPassTxt().sendKeys("jdk-1.8");
	}

	@When("User have to enter the valid invalid username and invalid password")
	public void user_have_to_enter_the_valid_invalid_username_and_invalid_password() {
		POJOLogin p = new POJOLogin();
		p.getEmailTxt().sendKeys("Selenium");
		p.getPassTxt().sendKeys("Sel-123");
	}
	
	@When("User have to click the forgetten password")
	public void user_have_to_click_the_forgetten_password() {
	    driver.findElement(By.xpath("//a[text()='Forgotten password?']")).click();
	}

	@When("User have to enter the emailaddress")
	public void user_have_to_enter_the_emailaddress() {
	    driver.findElement(By.id("identifmail")).sendKeys("java1232gmail.com");
	}

	@When("User have to click on search")
	public void user_have_to_click_on_search() {
	    driver.findElement(By.xpath("//button[text()='Search']")).click();
	}

	
}
