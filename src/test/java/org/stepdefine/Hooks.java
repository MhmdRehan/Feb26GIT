package org.stepdefine;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.reuse.BaseClass;

import cucumber.api.Scenario;
import cucumber.api.java.After;
import cucumber.api.java.Before;

public class Hooks extends BaseClass{
	
	
	@Before
	public void preCond() {
		System.out.println("Without order");

	}
	@Before(order=1)
	public void bef() {
		openChrome();

	}
	@Before(order=2)
	public void bef1() {
		System.out.println("Bef2");

	}
	
	@After
	public void postCond(Scenario s) {
		
		if (s.isFailed()) {
			TakesScreenshot ts = (TakesScreenshot)driver;
			byte[] snaps = ts.getScreenshotAs(OutputType.BYTES);
			s.embed(snaps, "image/png");
		}

	}

	@After(order=1)
	public void aft() {
		System.out.println("Aft1");

	}
	@After(order=2)
	public void aft2() {
		driver.close();

	}
}
