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

    const userName = page.locator("input#username");
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log( await page.title());
    //css
    await userName.fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await signIn.click();
    //wait until this locator shown up on page
    console.log(await page.locator("[style*='block']").textContent());
    //Assert it
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

    await userName.fill(""); //wipes out the existing content
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});

test('Page Playwright test', async ({browser, page}) => {
    await page.goto("https://google.com");
    //get title - put an assertion if it is correct
   console.log( await page.title());
   await expect (page).toHaveTitle("Google"); 
});