class HomePage {
    constructor(driver) {
        this.driver = driver;
    }
    get ProductTab() { return this.driver.$(`//android.widget.ImageView[@content-desc='Products']`); }
    get OrderTab() { return this.driver.$(`//android.widget.ImageView[@content-desc='Orders']`); }
    get SubscriptionTab() { return this.driver.$(`//android.widget.ImageView[@content-desc='Subscription']`); }
    get CartTab() { return this.driver.$(`//android.widget.ImageView[@content-desc='Cart']`); }
    

    //Action
    async navigateToProductscreen(){
        await this.ProductTab.waitForDisplayed({ timeout: 5000 });
        await this.ProductTab.click();
    }
    async navigateToOrderscreen(){
        await this.OrderTab.waitForDisplayed({ timeout: 5000 });
        await this.OrderTab.click();
    }
    async navigateToSubscriptionscreen(){
        await this.SubscriptionTab.waitForDisplayed({ timeout: 5000 });
        await this.SubscriptionTab.click();
    }
    async navigateToCartscreen(){
        await this.CartTab.waitForDisplayed({ timeout: 5000 });
        await this.CartTab.click();
    }

    
}
module.exports = HomePage;