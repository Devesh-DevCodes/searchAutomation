// desktopEdge searchPuppeteer.js

const puppeteer = require('puppeteer');
const fs = require('fs');

// Load queries from JSON file
const queries = JSON.parse(fs.readFileSync('queries.json', 'utf-8'));
const storageStatePath = './edgeStorageState.json';

(async () => {
    // const userDataDir = '/Users/devesh/Library/Application Support/Microsoft Edge/User Data/Profile 1';  //deveshlucky
    const userDataDir = '/Users/devesh/Library/Application Support/Microsoft Edge/User Data/Profile 2';   //pritilucky

    // Launch browser with saved session
    const browser = await puppeteer.launch({
        headless: false,
        userDataDir: userDataDir,
        executablePath: '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    });

    const page = await browser.newPage();

    // Set user-agent
    await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
    );

    // Load cookies from storage state
    if (fs.existsSync(storageStatePath)) {
        const cookies = JSON.parse(fs.readFileSync(storageStatePath, 'utf-8'));
        await page.setCookie(...cookies);
        console.log('Session cookies loaded.');
    }

    // Loop through queries
    let n=0;
    for (const query of queries) {
        console.log(`Searching for : [ ${n++} ] :  ${query}`);

        await page.goto('https://www.bing.com/', { waitUntil: 'networkidle2' });

        try {
            await page.waitForSelector('input[type="search"]', { timeout: 15000 });

            // Type query with a human-like delay
            for (const char of query) {
                await page.type('input[type="search"]', char, { delay: Math.random() * 200 + 50 });
            }

            await page.keyboard.press('Enter');

            await page.waitForSelector('#b_results', { timeout: 15000 });
            console.log(`Results loaded for "${query}"`);
        } catch (err) {
            console.error(`Error processing "${query}":`, err);
        }

        // Wait before the next query
        await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 3000));

    }

    await browser.close();
})();
