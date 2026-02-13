package org.test;

import org.junit.AfterClass;
import org.junit.runner.RunWith;
import org.stepdefine.JVMReportClass;

import cucumber.api.CucumberOptions;
import cucumber.api.SnippetType;
import cucumber.api.junit.Cucumber;

@RunWith(Cucumber.class)
@CucumberOptions(features="src//test//resources//Feature",glue="org.stepdefine",
					dryRun=false,monochrome=true,plugin= {"pretty",
							"html:C:\\Users\\moham\\eclipse-workspace\\new\\MavenJan\\AllReports\\htmlReport",
							"junit:C:\\Users\\moham\\eclipse-workspace\\new\\MavenJan\\AllReports\\junitReport\\facebook.xml",
							"json:C:\\Users\\moham\\eclipse-workspace\\new\\MavenJan\\AllReports\\jsonReport\\fb.json",
							"rerun:C:\\Users\\moham\\eclipse-workspace\\new\\MavenJan\\AllReports\\Rerunfile\\failed.txt"}
							,snippets=SnippetType.CAMELCASE,strict=true)
public class TestRunner extends JVMReportClass {

	@AfterClass
	public static void reports() {
		reportByJson("C:\\\\Users\\\\moham\\\\eclipse-workspace\\\\new\\\\MavenJan\\\\AllReports\\\\jsonReport\\\\fb.json");

	}
	
	
}
