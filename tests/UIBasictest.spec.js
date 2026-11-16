const { test } = require('@playwright/test');
//import test
test.only('First Playwright', async ({ browser }) => { //await works only when we use asynch before function

    //inside curly braces it consider as playwright browser else it consider as normal string
    //chrome-plugins/cookies
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.amazon.in");

    //playwright code--
    //step1-open browser
    //step2-enter u/p
    //step3-submit
    //function donot hv any name-func()
    //we can write it as ()=>


});
//testcase name and test case function
//asynchronous - not sequential
test.only('First Playwright 2', async ({ page }) => {
    await page.goto("https://www.amazon.in");

});