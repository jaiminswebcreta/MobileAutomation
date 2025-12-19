const { initDriver } = require('../../drivers/driver');
const LoginPage = require('../../pages/LoginPage');
const users = require('../../testdata/users.json');
const HomePage = require('../../pages/HomePage')

describe('Open App & Login Test', function () {
  
  // Increase timeout to 2 minutes for login flows
  this.timeout(120000);
  
  let driver;
  let loginPage;
  let homePage;

  it('should open the app and login with correct credentials', async () => {
    // 1. Initialize Driver
    driver = await initDriver();
    // await new Promise(resolve => setTimeout(resolve, 5000));
    
    // 2. Initialize Page Object
    loginPage = new LoginPage(driver);
    homePage = new HomePage(driver);

    // 3. Perform Actions
    // Step A: Navigate to the login screen (3 dots -> Guest -> Login Popup)
    await loginPage.navigateToLoginScreen();

    // Step B: Fill data and click login
    await loginPage.submitLogin(users.validUser.email, users.validUser.password);

    // Optional: Add a pause to see the result before test ends
    await new Promise(resolve => setTimeout(resolve, 5000));

    await homePage.navigateToProductscreen();

    await homePage.navigateToOrderscreen();

    await homePage.navigateToSubscriptionscreen();

    await homePage.navigateToCartscreen();


    

  
    // Cleanup (optional, depends on your driver implementation)
    // await driver.deleteSession();
  });


});