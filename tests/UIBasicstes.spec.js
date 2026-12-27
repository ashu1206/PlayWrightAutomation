const {test,expect} = require('@playwright/test');


// test('First Playwright test', async function() {
//     //playwright code - use await
//     //step1 - open browser - use await
//     //step2 - enter username/password - takes 2 seconds - use await

//     //step3 - click - use await
// });

// test('First Playwright test1', async () => {
//     //playwright code - use await
//     //step1 - open browser - use await
//     //step2 - enter username/password - takes 2 seconds - use await

//     //step3 - click - use await
    
// });


test.only('Browser Context Playwright test', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log( await page.title());
    //css
    await page.locator("input#username").fill("rahulshetty");
    await page.locator("[type='password']").fill("R@hul1290");
    await page.locator("#signInBtn").click();
    //wait until this locator shown up on page
    console.log(await page.locator("[style*='block']").textContent());
    //Assert it
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

});

test('Page Playwright test', async ({browser, page}) => {
    await page.goto("https://google.com");
    //get title - put an assertion if it is correct
   console.log( await page.title());
   await expect (page).toHaveTitle("Google"); 
});