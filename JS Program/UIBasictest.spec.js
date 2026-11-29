const { test, expect } = require('@playwright/test');
//import test
test('First Playwright', async ({ browser }) => { //await works only when we use asynch before function
   
    //inside curly braces it consider as playwright browser else it consider as normal string
    //chrome-plugins/cookies
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("[type='text']");
    const passWord = page.locator("#password");
    const butTon =    page.locator(".btn.btn-info.btn-md");
    const cardTitles = page.locator(".card-body a");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")
    //css and xpath 
    await userName.fill("rahulshetty");
    await passWord.fill("learning");
    await butTon.click();
    //wait until this locator shown up pages
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await passWord.fill("");
    await passWord.fill("Learning@830$3mK2");
    await butTon.click();
   //console.log(await cardTitles.nth(0).textContent());  //in place of nth(0) we can use first()  
   //console.log(await cardTitles.first().textContent()); 
 //extract with multiple webelements 
const allTitles = await cardTitles.allTextContents();
console.log(allTitles);
});
//testcase name and test case function
//asynchronous - not sequential
test('First Playwright 2', async ({ page }) => {
    await page.goto("https://www.amazon.in");
    //get title assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in")
});