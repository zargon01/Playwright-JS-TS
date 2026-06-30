//importing the test function from the @playwright/test module. This function is used to define test cases in Playwright.
const {test,expect} = require('@playwright/test');

//test comes from @playwright/test and it is used to define a test case. The first argument is the name of the test case, and the second argument is an asynchronous function that contains the test logic.
//browser = global fixture to interact with the browser instance. curly braces are used to tell that the browser is passed as an argument to the test function. If not given then treated as a normal string value
test('Browser context',async ({browser})=>
{
    //creates a new fresh browser instance without any context.
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://demo.automationtesting.in/Register.html");
    console.log(await page.title());
});

test('without context',async ({page})=>
{
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
    await page.locator([name='q']).fill("Playwright");
});