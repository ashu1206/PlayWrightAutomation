const {test, expect} = require('@playwright/test');


test('Login and get the first element', async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("ashukshukla612@gmail.com");
    await page.locator("#userPassword").fill("R@hul1290");
    await page.locator("[name='login']").click();
  // await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
 //   console.log(await page.locator(".card-body b").first().textContent());
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
})