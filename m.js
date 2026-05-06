const puppeteer = require("puppeteer");
const fs = require("fs");

(async () => {
  const userDataDir ="/Users/devesh/Library/Application Support/Microsoft Edge/User Data/Profile 1";  //deveshlucky
  // const userDataDir ="/Users/devesh/Library/Application Support/Microsoft Edge/User Data/Profile 2";  //pritilucky

  const browser = await puppeteer.launch({
    headless: false,
    userDataDir: userDataDir,
    executablePath:
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  });

  const page = await browser.newPage();

  // Define iPhone 6 emulation settings manually
  const iPhone6 = {
    name: "iPhone 6",
    viewport: {
      width: 375,
      height: 667,
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 10_3 like Mac OS X) AppleWebKit/602.1.50 (KHTML, like Gecko) Version/10.0 Mobile/14E5239e Safari/602.1",
  };

  // Apply emulation
  await page.setViewport(iPhone6.viewport);
  await page.setUserAgent(iPhone6.userAgent);

  const randomDelay = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  // Example search query
  const queries = JSON.parse(fs.readFileSync("queries.json", "utf-8"));
  for (const query of queries) {
    console.log(`Searching for: ${query}`);

    await page.goto("https://www.bing.com", { waitUntil: "networkidle2" });

    try {
      await page.waitForSelector('input[type="search"]', { timeout: 15000 });
      console.log("Search input found");

      // Type the query into the search field with human-like delay
      for (let char of query) {
        await page.type('input[type="search"]', char, {
          delay: randomDelay(100, 200),
        });
      }
    } catch (err) {
      console.error("Error waiting for search input:", err);
    }

    await page.keyboard.press("Enter");

    try {
      await page.waitForSelector("#b_results", { timeout: 15000 });
      console.log("Results loaded");
    } catch (err) {
      console.error("Error waiting for search results:", err);
    }

    const results = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("li.b_algo h2")).map(
        (h2) => h2.textContent
      );
    });

    console.log(`Results for "${query}":`);
    console.log(results);
    console.log("-------------------------------------------");
  }
  await browser.close();
})();
