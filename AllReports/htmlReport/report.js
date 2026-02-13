$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("src/test/resources/Feature/forgettenPassword.feature");
formatter.feature({
  "name": "To validate the forgetten pasword functionality in facebook application",
  "description": "",
  "keyword": "Feature",
  "tags": [
    {
      "name": "@Forget"
    }
  ]
});
formatter.scenario({
  "name": "Validate the FP functionality by username",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@Forget"
    },
    {
      "name": "@regression"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "User have to enter the url for facebook login",
  "keyword": "When "
});
formatter.match({
  "location": "StepDefinition.user_have_to_enter_the_url_for_facebook_login()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User have to click the forgetten password",
  "keyword": "When "
});
formatter.match({
  "location": "StepDefinition.user_have_to_click_the_forgetten_password()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User have to enter the emailaddress",
  "keyword": "And "
});
formatter.match({
  "location": "StepDefinition.user_have_to_enter_the_emailaddress()"
});
formatter.result({
  "error_message": "org.openqa.selenium.NoSuchElementException: no such element: Unable to locate element: {\"method\":\"css selector\",\"selector\":\"#identifmail\"}\n  (Session info: chrome\u003d144.0.7559.110)\nFor documentation on this error, please visit: https://www.selenium.dev/documentation/webdriver/troubleshooting/errors#no-such-element-exception\nBuild info: version: \u00274.34.0\u0027, revision: \u0027707dcb4246*\u0027\nSystem info: os.name: \u0027Windows 11\u0027, os.arch: \u0027amd64\u0027, os.version: \u002710.0\u0027, java.version: \u002711.0.21\u0027\nDriver info: org.openqa.selenium.chrome.ChromeDriver\nCommand: [eed923cb6d1c10db52aa21bece7557f1, findElement {value\u003didentifmail, using\u003did}]\nCapabilities {acceptInsecureCerts: false, browserName: chrome, browserVersion: 144.0.7559.110, chrome: {chromedriverVersion: 144.0.7559.133 (7da823b1d59..., userDataDir: C:\\Users\\moham\\AppData\\Loca...}, fedcm:accounts: true, goog:chromeOptions: {debuggerAddress: localhost:55646}, goog:processID: 2836, networkConnectionEnabled: false, pageLoadStrategy: normal, platformName: windows, proxy: Proxy(), se:cdp: ws://localhost:55646/devtoo..., se:cdpVersion: 144.0.7559.110, setWindowRect: true, strictFileInteractability: false, timeouts: {implicit: 0, pageLoad: 300000, script: 30000}, unhandledPromptBehavior: dismiss and notify, webauthn:extension:credBlob: true, webauthn:extension:largeBlob: true, webauthn:extension:minPinLength: true, webauthn:extension:prf: true, webauthn:virtualAuthenticators: true}\nSession ID: eed923cb6d1c10db52aa21bece7557f1\r\n\tat java.base/jdk.internal.reflect.NativeConstructorAccessorImpl.newInstance0(Native Method)\r\n\tat java.base/jdk.internal.reflect.NativeConstructorAccessorImpl.newInstance(NativeConstructorAccessorImpl.java:62)\r\n\tat java.base/jdk.internal.reflect.DelegatingConstructorAccessorImpl.newInstance(DelegatingConstructorAccessorImpl.java:45)\r\n\tat java.base/java.lang.reflect.Constructor.newInstance(Constructor.java:490)\r\n\tat org.openqa.selenium.remote.ErrorCodec.decode(ErrorCodec.java:167)\r\n\tat org.openqa.selenium.remote.codec.w3c.W3CHttpResponseCodec.decode(W3CHttpResponseCodec.java:138)\r\n\tat org.openqa.selenium.remote.codec.w3c.W3CHttpResponseCodec.decode(W3CHttpResponseCodec.java:50)\r\n\tat org.openqa.selenium.remote.HttpCommandExecutor.execute(HttpCommandExecutor.java:215)\r\n\tat org.openqa.selenium.remote.service.DriverCommandExecutor.invokeExecute(DriverCommandExecutor.java:216)\r\n\tat org.openqa.selenium.remote.service.DriverCommandExecutor.execute(DriverCommandExecutor.java:174)\r\n\tat org.openqa.selenium.remote.RemoteWebDriver.execute(RemoteWebDriver.java:544)\r\n\tat org.openqa.selenium.remote.ElementLocation$ElementFinder$2.findElement(ElementLocation.java:165)\r\n\tat org.openqa.selenium.remote.ElementLocation.findElement(ElementLocation.java:66)\r\n\tat org.openqa.selenium.remote.RemoteWebDriver.findElement(RemoteWebDriver.java:367)\r\n\tat org.openqa.selenium.remote.RemoteWebDriver.findElement(RemoteWebDriver.java:361)\r\n\tat org.stepdefine.StepDefinition.user_have_to_enter_the_emailaddress(StepDefinition.java:75)\r\n\tat ✽.User have to enter the emailaddress(src/test/resources/Feature/forgettenPassword.feature:9)\r\n",
  "status": "failed"
});
formatter.step({
  "name": "User have to click on search",
  "keyword": "And "
});
formatter.match({
  "location": "StepDefinition.user_have_to_click_on_search()"
});
formatter.result({
  "status": "skipped"
});
formatter.embedding("image/png", "embedded0.png");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.uri("src/test/resources/Feature/loginFunctionality.feature");
formatter.feature({
  "name": "To validate login functionality in Facebook application",
  "description": "",
  "keyword": "Feature",
  "tags": [
    {
      "name": "@login"
    }
  ]
});
formatter.scenario({
  "name": "Validate the login by using valid credentials",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@login"
    },
    {
      "name": "@valid"
    },
    {
      "name": "@sanity"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "User have to enter the url for facebook login",
  "keyword": "When "
});
formatter.match({
  "location": "StepDefinition.user_have_to_enter_the_url_for_facebook_login()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User have to enter the valid username and password",
  "rows": [
    {
      "cells": [
        "Username",
        "Phone",
        "Email",
        "Password"
      ]
    },
    {
      "cells": [
        "Ragu",
        "56829293",
        "Ragu123@gmail.com",
        "123@#$"
      ]
    },
    {
      "cells": [
        "Kavin",
        "7327839",
        "Kavin123@gmail.com",
        "KK-192"
      ]
    },
    {
      "cells": [
        "Babu",
        "9382489",
        "BK-1233",
        "IIU(93)"
      ]
    }
  ],
  "keyword": "When "
});
formatter.match({
  "location": "StepDefinition.user_have_to_enter_the_valid_username_and_password(DataTable)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User have to click the login button",
  "keyword": "And "
});
formatter.match({
  "location": "StepDefinition.user_have_to_click_the_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "Validate the login by using Invalid credentials",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@login"
    },
    {
      "name": "@invalid"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "User have to enter the url for facebook login",
  "keyword": "When "
});
formatter.match({
  "location": "StepDefinition.user_have_to_enter_the_url_for_facebook_login()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User have to enter the valid username and invalid password",
  "keyword": "When "
});
formatter.match({
  "location": "StepDefinition.user_have_to_enter_the_valid_username_and_invalid_password()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User have to click the login button",
  "keyword": "And "
});
formatter.match({
  "location": "StepDefinition.user_have_to_click_the_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "Validate the login by using Invalid credentials",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@login"
    },
    {
      "name": "@invalid"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "User have to enter the url for facebook login",
  "keyword": "When "
});
formatter.match({
  "location": "StepDefinition.user_have_to_enter_the_url_for_facebook_login()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User have to enter the valid invalid username and invalid password",
  "keyword": "When "
});
formatter.match({
  "location": "StepDefinition.user_have_to_enter_the_valid_invalid_username_and_invalid_password()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User have to click the login button",
  "keyword": "And "
});
formatter.match({
  "location": "StepDefinition.user_have_to_click_the_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
});