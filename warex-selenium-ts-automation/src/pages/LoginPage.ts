import { WebDriver, By, until } from 'selenium-webdriver';
import { expect } from 'chai';

/**
 * LoginPage class contains all locators and methods for the application's login screen.
 */
export class LoginPage {
    private driver: WebDriver;
    private readonly loginUrl = 'https://warex.ai/workspace/login/';
    
    // --- LOCATORS FOR LOGIN/AUTH ---
    private readonly emailInput = By.xpath('//*[@id="app"]/div/div/main/div/form/div[2]/div/div/input');
    private readonly passwordInput = By.xpath('//*[@id="app"]/div/div/main/div/form/div[3]/div/div/input');
    private readonly loginButton = By.xpath('//*[@id="app"]/div/div/main/div/form/div[5]/button');
    // Assuming the error message appears in a specific element near the form
    private readonly errorMessageElement = By.xpath("//div[contains(@class, 'error-message')] | //p[@class='login-error']"); 
    private readonly forgetPasswordButton = By.xpath('//*[@id="app"]/div/div/main/div/form/div[5]/a');
    // Element only present after successful login (used for assertion)
    private readonly dashboardIndicator = By.id('__nuxt'); 

    constructor(driver: WebDriver) {
        this.driver = driver;
    }

    public async navigateToLogin(): Promise<void> {
        await this.driver.get(this.loginUrl);
    }
    /**
     * Locates, waits for visibility, and clicks a generic element.
     */
    private async _clickElement(locator: By, name: string): Promise<void> {
        console.log(`Attempting to locate and click the ${name}...`);
        
        const element = await this.driver.wait(
            until.elementLocated(locator), 
            10000, 
            `${name} element not found on page.`
        );
        
        await this.driver.wait(
            until.elementIsVisible(element), 
            5000, 
            `${name} element is not visible.`
        );
        
        await element.click();
        console.log(`${name} clicked successfully.`);
    }

    /**
     * Inputs credentials and clicks the login button.
     * @param email The email address to enter.
     * @param password The password to enter.
     */
    public async login(email: string, password: string): Promise<void> {
        console.log(`Attempting login with email: ${email}`);
        
        const emailField = await this.driver.findElement(this.emailInput);
        const passwordField = await this.driver.findElement(this.passwordInput);
        
        await emailField.sendKeys(email);
        await passwordField.sendKeys(password);
        
        await this.clickLogin(); 
        console.log("Login button clicked.");
    }
    
    /**
     * Clears the email and password input fields.
     */
    public async clearLoginFields(): Promise<void> {
        console.log("Clearing login fields...");
        await this.driver.findElement(this.emailInput).clear();
        await this.driver.findElement(this.passwordInput).clear();
        console.log("Login fields cleared successfully.");
    }

    /**
     * Retrieves the text of the login error message.
     */
    public async getErrorMessageText(): Promise<string> {
        // Wait specifically for the error message element to be visible
        await this.driver.wait(
            until.elementIsVisible(this.driver.findElement(this.errorMessageElement)),
            10000,
            "Login error message was not displayed."
        );
        return this.driver.findElement(this.errorMessageElement).getText();
    }
    
    /**
     * Checks if the user is successfully logged in by verifying the dashboard element.
     */
    public async isLoggedIn(): Promise<void> {
        console.log("Checking for successful login indicator...");
        // Wait for the dashboard indicator to be located (implies successful redirect/load)
        await this.driver.wait(
            until.elementLocated(this.dashboardIndicator),
            15000,
            "Did not find dashboard indicator after successful login attempt."
        );
        console.log("Successfully logged in and reached the dashboard.");
    }
    
    /**
     * Clicks the login button directly.
     */
    public async clickLogin(): Promise<void> {
        await this._clickElement(this.loginButton, "Login Button");
    }
    
    /**
     * Clicks the forget password button directly.
     */
    public async clickForgetPassword(): Promise<void>{
        await this._clickElement(this.forgetPasswordButton, "Forget Password Button")
    }
}