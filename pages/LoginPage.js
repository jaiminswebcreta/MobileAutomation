class LoginPage {
    constructor(driver) {
        this.driver = driver;
    }

    // --- SELECTORS (Replace these with values from Appium Inspector) ---
    get threeDotsMenu() { return this.driver.$(`//android.widget.ImageView[@package='com.hydrofy' and @bounds='[951,83][1070,201]']`); } // "~" means Accessibility ID
    get guestProfile() { return this.driver.$(`//android.view.View[@content-desc='Guest User\nUser Type']`); } 
    get loginPopupOption() { return this.driver.$(`//android.view.View[@content-desc='Login']`); } 
    get emailInput() { return this.driver.$("//android.widget.EditText[@hint='Enter Your Email']"); }
    get passwordInput() { return this.driver.$("//android.widget.EditText[@hint='Enter Your Password']"); }
    get loginButton() { return this.driver.$(`//android.view.View[@content-desc='Continue']`); }

    // --- ACTIONS ---

    async navigateToLoginScreen() {
        // 1. Click top right 3 dots
        await this.threeDotsMenu.waitForDisplayed({ timeout: 5000 });
        await this.threeDotsMenu.click();

        // 2. Click Guest User Profile
        await this.guestProfile.waitForDisplayed();
        await this.guestProfile.click();

        // 3. Click Login on the popup
        await this.loginPopupOption.waitForDisplayed();
        await this.loginPopupOption.click();
    }

    async submitLogin(email, password) {
        // 4. Enter Email
        await this.emailInput.waitForDisplayed();
        await this.emailInput.click();
        await this.emailInput.setValue(email);

        // 5. Enter Password
        await this.passwordInput.click();
        await this.passwordInput.setValue(password);

        // 6. Click Login Button
        await this.loginButton.click();
    }
}

module.exports = LoginPage;