// desktopEdge saveSession.js
//   node dss.js
const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    const userDataDir = '/Users/devesh/Library/Application Support/Microsoft Edge/User Data/Profile 1';
    const storageStatePath = './edgeStorageState.json'; // Path to save session state

    const browser = await puppeteer.launch({
        headless: false,
        userDataDir: userDataDir, // Use your Microsoft Edge user data directory
        executablePath: '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', // Path to Edge executable
    });

    const page = await browser.newPage();

    // Set a user-agent to mimic Edge browser
    await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
    );

    // Navigate to Bing for manual login
    console.log('Navigating to Bing for manual login...');
    await page.goto('https://www.bing.com', { waitUntil: 'networkidle2' });

    console.log('Please log in manually and then press Enter in the terminal.');

    // Wait for the user to press Enter
    await new Promise(resolve => process.stdin.once('data', () => resolve()));

    // Save session state (cookies)
    console.log('Saving session state...');
    const cookies = await page.cookies();
    fs.writeFileSync(storageStatePath, JSON.stringify(cookies, null, 2));
    console.log(`Session state saved to ${storageStatePath}`);

    // Close the browser
    await browser.close();

    // Exit the process to close the terminal automatically
    console.log('Terminating the process...');
    process.exit();
})();
