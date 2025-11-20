import { WebDriver, By, until, Key } from 'selenium-webdriver';
import { BasePage } from './BasePage';

/**
 * Page Object Model for the WareX Home Page.
 */
export class HomePage extends BasePage {
    private readonly url = 'https://warex.ai';

    // --- Locators (Using XPath/CSS for better clarity and targeting Japanese text) ---
    private readonly cookieConsentAgreeButton = By.xpath("//button[contains(text(), '同意する')]");// LOGGED-IN FUNCTIONALITY ENTRY
    private readonly inquiryButton = By.xpath("//span[@class='text-xs lg:text-sm xl:px-4 lg:px-2']");//Inquiry Pa
    private readonly loginButton =  By.xpath("//span[@class='text-xs block']");// LOGGED-IN FUNCTIONALITY ENTRY
    private readonly mainTitle = By.css('h1'); // H1 element for main page title
    private readonly paraTitle = By.css('p');// P element for paragraph text 
    private readonly searchWarehouseButton = By.xpath("//div[@class='mt-8 -mx-2 md:flex items-center justify-center xl:justify-start']//a[@class='heap-sign-up-button-fv signup-button bg-orange'][contains(text(),'倉庫をMAPで探す')]"); // GENERAL SEARCH
    private readonly inputButton = By.xpath("//input[@placeholder='倉庫を検索（例：横浜']"); // Input and search
    private readonly targetImageButton = By.xpath('//*[@id="__layout"]/div/div[2]/div/section[1]/div[1]/div/img');
    private readonly mainMenuLink = By.xpath('//*[@id="__layout"]/div/div[1]/div[3]/div/ul[1]/li[1]/button');
    private readonly subMenuItemLink =By.xpath("//a[@class='py-2 px-4 block'][contains(text(),'よくあるご質問')]"); 
    private readonly searchResultPageTitle = By.css('h1.search-title'); // Assuming the search results page has this title class

    // --- Actions ---

    public async navigateToHome(): Promise<void> {
        await this.driver.get(this.url);
    }

    public async acceptCookies(): Promise<void> {
        try {
            // Attempt to find and click the cookie banner. Uses a short timeout for optional element.
            await this.driver.wait(until.elementLocated(this.cookieConsentAgreeButton), 5000).click();
        } catch (error) {
            // Silently ignore if the banner is not present (already accepted or environment specific)
        }
    }

     /**
     * Pauses test execution for a specified number of milliseconds.
     * @param milliseconds The number of milliseconds to wait.
     */
    public async wait(milliseconds: number): Promise<void> {
        console.log(`Pausing execution for ${milliseconds}ms...`);
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    }

     /**
     * Locates an element and performs a mouse-hover action on it.
     * @param locator The By object (XPath, CSS, etc.) for the element to hover over.
     * @param name A descriptive name for the element (used in console logs).
     */
    private async _hoverElement(locator: By, name: string): Promise<void> {
        console.log(`Attempting to locate and hover over the ${name}...`);
        
        // 1. Wait for element to be present in the DOM (10s)
        const element = await this.driver.wait(
            until.elementLocated(locator), 
            10000, 
            `${name} element not found on page for hover.`
        );
        
        // 2. Perform the hover action using driver.actions()
        await this.driver.actions().move({ origin: element }).perform();
        console.log(`${name} hovered successfully. Sub-menu should now be visible.`);
        
        //Add a short wait to ensure the menu fully transitions open
        await this.wait(500);
    }

    // Inquiry button method 
    public async clickInquiry(): Promise<void> {
        // Reduced to a single line calling the reusable function
        await this._clickElement(this.inquiryButton, "Inquiry Button");
    }

    // Login button method 
    public async clickLogin(): Promise<void> {
        // Reduced to a single line calling the reusable function
        await this._clickElement(this.loginButton, "Login Button");
    }

    //Search button method 
    public async clickSearch(): Promise<void> {
        // Reduced to a single line calling the reusable function
        await this._clickElement(this.searchWarehouseButton, "Search Button");
    }

     /**
     * Performs the multi-step navigation for a sub-menu link.
     * 1. Hovers over the main menu link (to reveal sub-menu).
     * 2. Clicks the sub-menu item link.
     */
    public async navigateToFaq(): Promise<void> {
        // 1. Hover over the parent link
        await this._hoverElement(this.mainMenuLink, "Main Menu Link ('WareXとは')");
        
        // 2. Click the now-visible sub-link
        await this._clickElement(this.subMenuItemLink, "Sub-Menu Link ('よくある質問')");
    }
    
     /**
     * Clears the search box, inputs text, and executes the search.
     * @param text The text to input into the search box.
     */
    public async inputAndSearch(text: string): Promise<void> {
        const searchInput = await this.driver.wait(
            until.elementLocated(this.inputButton),
            10000,
            "Search input box not found."
        );
        
        // 1. Clear the text box
        await searchInput.clear();
        console.log("Search box cleared.");
        
        // 2. Input the search term
        await searchInput.sendKeys(text);
        console.log(`Inputted text: "${text}"`);
        
        // 3. Search: Assuming pressing ENTER triggers the search
        await searchInput.sendKeys(Key.RETURN);
        console.log("Search initiated by pressing ENTER.");
        
        //check it again because I don't know existing bug or not 
        //but the search button can't excute by 1 time, need to press search button for twice to get the correct result
        await this._clickElement(this.targetImageButton, "Image Element (Absolute XPath)");
        await searchInput.sendKeys(Key.RETURN);
    }
    
    // --- Assertions/Getters ---

    public async getPageTitleText(): Promise<string> {
        const title = await this.findElement(this.mainTitle);
        return title.getText();
    }

    public async getParagraphText(): Promise<string> {
        const title = await this.findElement(this.paraTitle);
        return title.getText();
    }

    public async getSearchResultPageTitleText(): Promise<string> {
        const title = await this.findElement(this.searchResultPageTitle);
        return title.getText();
    }
}