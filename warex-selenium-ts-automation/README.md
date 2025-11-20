# WareX E2E Automation Tests

This project contains End-to-End (E2E) automation tests for the WareX website (`https://warex.ai`) using **TypeScript** and **Selenium WebDriver**.

## Prerequisites

1.  **Node.js**: Ensure you have Node.js (version 16 or higher) installed.
[Download here](https://nodejs.org/)
2.  **Web Browser**: Google Chrome is the target browser for these tests.
3.  **ChromeDriver**: Ensure `chromedriver` is installed and its executable path is correctly set in your system's PATH environment variable, or use a tool like `selenium-standalone` to manage the driver.

## Project Structure

```
├── pages/
│   ├── BasePage.ts      # Base page class with common methods
│   ├── HomePage.ts      # Page Object Model for WareX home page
│   └── LoginPage.ts     # Page Object Model for login functionality
├── test.ts              # Main test suite with test cases A1-A7
├── package.json         # Project dependencies
└── README.md           # This file
```

## Installation

1.  **Initialize Project & Install Dependencies:**
    ```bash
    # Assuming you are in the project root directory
    npm install
    ```
    This command installs `selenium-webdriver`, `typescript`, `ts-node`, `mocha`, and their respective types.

## Running the Tests

Tests are executed via the `mocha` test runner using `ts-node`.

1.  **Execute all tests in the suite:**
    ```bash
    npm test
    ```

## Test Cases Overview

The test suite includes the following automated test cases:

| Test ID | Description |
|---------|-------------|
| **A1** | Verify homepage loads successfully and displays main Japanese title |
| **A2** | Verify navigation to inquiry page (お問い合わせ) |
| **A3** | Verify warehouse search functionality with location input |
| **A4** | Navigate to home page and verify URL/title |
| **A5** | Navigate to login page and verify URL |
| **A6** | Check "Forget Password" functionality |
| **A7** | Test both failed and successful login scenarios |

## Configuration

### Update Test Credentials (A7 Test)

In `test.ts`, update the login credentials for test A7:

```typescript
const validEmail = 'your-email@example.com';
const validPassword = 'your-password';
```
## Troubleshooting

### ChromeDriver Issues

If you encounter ChromeDriver compatibility issues:

```bash
npm install --save-dev chromedriver
```

Then update your code to explicitly set the ChromeDriver path.

### Element Not Found Errors

- Increase timeout values in `BasePage.ts` (default: 10000ms)
- Check if the website structure has changed
- Verify XPath/CSS selectors are still valid

### Japanese Character Encoding

Ensure your terminal/console supports UTF-8 encoding to display Japanese characters correctly.