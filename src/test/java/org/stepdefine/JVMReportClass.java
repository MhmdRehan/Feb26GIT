package org.stepdefine;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

import net.masterthought.cucumber.Configuration;
import net.masterthought.cucumber.ReportBuilder;

public class JVMReportClass {
	
	public static void reportByJson(String jsonPath) {
		
		File f = new File("C:\\Users\\moham\\eclipse-workspace\\new\\MavenJan\\AllReports\\JVMReport");
		
		Configuration c = new Configuration(f, "Facebook");
		c.addClassifications("Platform", "Windows");
		c.addClassifications("Tools", "Selenium");
		
		
		List<String> li = new ArrayList<String>();
		li.add(jsonPath);
		
		ReportBuilder r = new ReportBuilder(li, c);
		r.generateReports();

	}

}

