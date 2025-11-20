import { WebDriver, By, until, WebElement } from 'selenium-webdriver';

/**
 * BasePage provides common methods and properties for all Page Objects.
 */
export abstract class BasePage {
    protected driver: WebDriver;
    protected readonly timeout = 10000;
    protected baseUrl: string = 'https://warex.ai';

    constructor(driver: WebDriver) {
        this.driver = driver;
    }

    /**
     * Waits for an element to be visible and returns it.
     */
    protected async findElement(locator: By): Promise<WebElement> {
        // Wait for the element to be located on the DOM
        await this.driver.wait(until.elementLocated(locator), this.timeout);
        const element = await this.driver.findElement(locator);
        // Wait for the element to be visible
        await this.driver.wait(until.elementIsVisible(element), this.timeout);
        return element;
    }

    /**
     * Clicks an element after waiting for it to be clickable.
     */
    public async _clickElement(locator: By, name: string): Promise<void> {
        console.log(`Attempting to locate and click the ${name}...`);
        
        // 1. Wait for element to be present in the DOM (10s)
        const element = await this.driver.wait(
            until.elementLocated(locator), 
            10000, 
            `${name} element not found on page.`
        );
        
        // 2. Wait for element to be visible (10s)
        await this.driver.wait(
            until.elementIsVisible(element), 
            10000, 
            `${name} element is not visible.`
        );
        
        // 3. Perform the click
        await element.click();
        console.log(`${name} clicked successfully.`);
    }
    
    // Retrieves the current URL for assertions
    public async getCurrentUrl(): Promise<string> {
        return this.driver.getCurrentUrl();
    }
    /** Navigates to a path relative to the baseUrl. */
    public async navigateTo(path: string = '/'): Promise<void> {
        await this.driver.get(`${this.baseUrl}${path}`);
    }
}