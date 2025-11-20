import 'mocha';
import { assert } from 'chai';
import { Builder, By, WebDriver } from 'selenium-webdriver';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';

describe('WareX Public Functionality Automation Suite', function() {
    this.timeout(20000); // Set timeout for the whole suite
    let driver: WebDriver;
    let homePage: HomePage;
    let loginPage: LoginPage;

    before(async function() {
        // Setup WebDriver (using Chrome, replace with other browsers as needed)
        driver = await new Builder().forBrowser('chrome').build();
        homePage = new HomePage(driver);
        loginPage = new LoginPage(driver);
    });

    beforeEach(async function() {
        // Navigate to the home page before each test
        await homePage.navigateToHome();
        //await loginPage.navigateToLogin();
        await homePage.acceptCookies(); // Handle cookie banner
    });

    after(async function() {
        // Quit the driver after all tests are done
        await driver.quit();
    });

    // --- Automation Test Cases (A1 to A7) ---

    it('A1: Verify Homepage loads successfully and displays the main Japanese title', async function() {
        // Assertion 1: Check the main page title (H1) text.
        const titleText = await homePage.getPageTitleText();
        assert.include(titleText, '倉庫探しはWareX', 'H1 title should contain the core platform name.');
        
        // Assertion 2: Check the URL is the expected base URL.
        const currentUrl = await homePage.getCurrentUrl();
        assert.equal(currentUrl, 'https://warex.ai/', 'The current URL should be the base URL.');
    });
    
    it('A2: Verify the navigation button of お問い合わせ ', async function() {
        await homePage.clickInquiry();
        await homePage.acceptCookies(); // Handle cookie banner
        // Assertion 1: Check the main page title (H1) text.
        const titleText = await homePage.getPageTitleText();
        console.log("tile Text",titleText);
        assert.include(titleText, 'お問い合わせ', 'H1 title should contain the core platform name.');

         // Assertion 2: Check the URL is the expected base URL.
        const currentUrl = await homePage.getCurrentUrl();
        assert.equal(currentUrl, 'https://warex.ai/contact/', 'The current URL should be the base URL.');
    });

    it('A3: Verify to search area', async function() {
        await homePage.clickSearch();
        await homePage.wait(5000);
        await homePage.inputAndSearch("宮崎");
        await homePage.wait(10000);

        // Assertion: Check that the paragrangraph text to check the result changed 
        const paraText = await homePage.getParagraphText();
        console.log("tile Text",paraText);
        assert.include(paraText, '254 件の倉庫が見つかりました', 'Paragraph title should contain the number of search result.');
       
    });

    it('A4: Navigate to Home', async function() {
        await homePage.navigateToHome();
         // Assertion 1: Check the main page title (H1) text.
        const titleText = await homePage.getPageTitleText();
        assert.include(titleText, '倉庫探しはWareX', 'H1 title should contain the core platform name.');
        
        // Assertion 2: Check the URL is the expected base URL.
        const currentUrl = await homePage.getCurrentUrl();
        assert.equal(currentUrl, 'https://warex.ai/', 'The current URL should be the base URL.');
    });

    it('A5: Navigate to Login', async function() {
        await loginPage.navigateToLogin();

        // Assertion: Check the URL is the expected base URL.
        const currentUrl = await homePage.getCurrentUrl();
        assert.equal(currentUrl, 'https://warex.ai/workspace/login/', 'The current URL should be the base URL.');
    });

    it('A6: Check Forget Password', async function() {
        await loginPage.navigateToLogin();
        await loginPage.clickForgetPassword();
        
        // Assertion: Check the main page title (H1) text.
        const titleText = await homePage.getPageTitleText();
        assert.include(titleText, 'パスワードの再設定手順をお送りいたします。', 'H1 title should contain the core platform name.');
        console.log(titleText);
    });

    it('A7: Check Login Failed/Success', async function() {
        await loginPage.navigateToLogin();
        await homePage.wait(10000)
         // Mock Initialization (Assuming driver/pages are initialized in before())
        const invalidEmail = 'invalid@example.com';
        const invalidPassword = 'wrongpassword';
        const expectedNGMessage = 'ログインに失敗しました。'; 
        
        // Replace with your actual valid credentials
        const validEmail = 'maythu.aung831@gmail.com';
        const validPassword = 'T1234567a';
        
        // --- NG Test: Invalid Login ---
        console.log("\n--- Starting Negative Login Test (NG) ---");
        await loginPage.login(invalidEmail, invalidPassword); // Uses LoginPage
        
        // Assertion: Check that the paragrangraph text to check the result changed 
        const paraText = await homePage.getParagraphText();
        console.log("tile Text",paraText);
        assert.include(paraText, expectedNGMessage, 'Paragraph title should contain the number of search result.');
        
        // --- Clear Fields ---
        await loginPage.clearLoginFields(); // Uses LoginPage
        await homePage.wait(500); // Wait for potential UI clear animation/reset

        // --- OK Test: Valid Login ---
        console.log("\n--- Starting Positive Login Test (OK) ---");
        await loginPage.login(validEmail, validPassword); // Uses LoginPage
        
        // Check for successful login indicator (dashboard element visibility)
        await loginPage.isLoggedIn(); // Uses LoginPage

        console.log("OK Test Passed. Successfully simulated login and dashboard view.");
    });

});