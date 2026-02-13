package org.reuse;

import java.awt.AWTException;
import java.awt.Robot;
import java.awt.event.KeyEvent;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

import org.apache.commons.io.FileUtils;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;

public class BaseClass {
	public static WebDriver driver;
	public static void openChrome() {
		 driver = new ChromeDriver();
		driver.manage().window().maximize();
	}
	
	public static void launchUrl(String url) {
		driver.get(url);
	}
	
	public static void passValue(WebElement ele, String data) {
		ele.sendKeys(data);
	}

	public static void enter() throws AWTException {
		Robot r = new Robot();
		r.keyPress(KeyEvent.VK_ENTER);
		r.keyRelease(KeyEvent.VK_ENTER);

	}
	
	public static void tab() throws AWTException {
		Robot r = new Robot();
		r.keyPress(KeyEvent.VK_TAB);
		r.keyRelease(KeyEvent.VK_TAB);
	}
	
	public static void takeSnap(String name)throws IOException {
		TakesScreenshot ts =(TakesScreenshot)driver;
		File temp = ts.getScreenshotAs(OutputType.FILE);
		File target=new File("\\folderpath\\"+name+".png"); //---\\folderpath\\facebook.png
		FileUtils.copyFile(temp, target);
	}
	
	public static void jsClick(WebElement ele) {
		JavascriptExecutor js = (JavascriptExecutor)driver;
		js.executeScript("arguments[0].click()", ele);
	}
	
	public static void jsSendKeys(WebElement ele,String data) {
		JavascriptExecutor js = (JavascriptExecutor)driver;
		js.executeScript("arguments[0].setAttribute('value','"+data+"')", ele);
	}
	public static String readFromExcel(String sht, int rw, int cl) throws IOException {
		
		File f = new File("C:\\Users\\moham\\eclipse-workspace\\new\\MavenJan\\XLFolder\\JanTestDatas.xlsx");	
		FileInputStream fis = new FileInputStream(f);
		Workbook w = new XSSFWorkbook(fis);
		Sheet sh = w.getSheet(sht);
		Row r = sh.getRow(rw);
		Cell c = r.getCell(cl);
		
		int type = c.getCellType();
		String value="";
		if (type==1) {
			 value = c.getStringCellValue();	
		}
		else if(DateUtil.isCellDateFormatted(c)) {
			Date dd = c.getDateCellValue();
			SimpleDateFormat sdf = new SimpleDateFormat("dd-MM-yyyy"); //MM-dd-yyyy
			value = sdf.format(dd);
		} 
		else {
			double num = c.getNumericCellValue();
			long l=(long)num;
			 value = String.valueOf(l);
		}
		
		return value;
	}
	
}
