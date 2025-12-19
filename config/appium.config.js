exports.config = {
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',

  capabilities: {
    platformName: 'Android',
    'appium:platformVersion': '16',
    'appium:deviceName': 'emulator-5554',
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.hydrofy',
    'appium:appActivity': 'com.hydrofy.MainActivity',
    'appium:autoGrantPermissions': true
   
  }
};
