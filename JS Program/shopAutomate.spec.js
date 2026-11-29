const { test } = require("@playwright/test");
test.only("register", async ({ page }) => {
    console.log("register");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/register");
    await page.locator("#firstName").fill("Apurva");
    await page.locator("[formcontrolname='lastName']").fill("Gupta");
    await page.locator(".form-group input").nth(2).fill("apurva9110@gmail.com");
    await page.locator("#userMobile").fill("9891718014");
    // await page.locator("[formcontrolname='occupation']").selectOption({index:3});
    // await page.locator("[formcontrolname='occupation']").selectOption({label: 'Doctor'});
    await page.locator("[formcontrolname='occupation']").selectOption('1: Doctor');
    await page.getByLabel('Female').check();
    await page.locator("#userPassword").fill("9891718014");
    await page.locator("#confirmPassword").fill("9891718014");
    await page.locator("[type='checkbox']").click();
    await page.locator("#login").click();
    await expect(page.locator("[style*='block']")).toContainText("Please");
})

