const {test, expect} = require('@playwright/test');

test.only('add product flow', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");


    const emailField = page.locator("[type='email']")
    const passwordField = page.locator("[placeholder*=passsword]")
    const loginButton = page.locator("input.btn")
    const cartButton = page.locator("[routerlink='/dashboard/cart']")
    const checkoutButton = page.locator("li.totalRow button")

    const products = page.locator("div.card-body")

    const email = "qqwedrf.baba@superman.com"
    const password = "Ilove#Supergirl69"

    await emailField.fill(email);
    await passwordField.fill(password);
    await loginButton.click();

    await page.waitForLoadState('networkidle');
    const productsTitle = await products.locator("b").allTextContents();
    console.log(productsTitle);
    const productCount = await products.count();
    console.log(productCount);
    for (let i=0;i<productCount;i++){
        if(await products.nth(i).locator("b").textContent() === "ZARA COAT 3"){
            console.log(await products.nth(i).locator("b").textContent())
            await products.nth(i).locator("text=Add To Cart").click();
            break;
        }
    }
    await cartButton.click();
    await expect(page.locator("div.cartSection h3")).toHaveText("ZARA COAT 3");
    await checkoutButton.click();   
    await expect(page.locator("div.item__title")).toHaveText("ZARA COAT 3");
    await page.locator("input[placeholder='Select Country']").pressSequentially("ind");

    const countryOption = page.locator("button.ta-item")
    await countryOption.first().waitFor();
    const countryCount = await countryOption.count();
    for (let i=0; i<countryCount; i++)
    {
        const countryOptionsText = await countryOption.nth(i).textContent();
        if (countryOptionsText.trim() === "India")
        {
            await countryOption.nth(i).click();
            break;
        }
    }
    await expect(page.locator(".user__name label")).toHaveText(email);
    await page.locator("a.action__submit").click();
    await expect(page.locator("h1.hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator("label.ng-star-inserted").textContent();
    console.log(orderId);
    await page.locator("button[routerlink='/dashboard/myorders']").click();
    const OrdersIdTable = page.locator("tr.ng-star-inserted")
    await OrdersIdTable.first().waitFor();
    for (let i=0; i< await OrdersIdTable.count(); i++)
    {
        const orderIdTableText = await OrdersIdTable.locator("th").nth(i).textContent();
        if (orderId.includes(orderIdTableText))
        {
            await OrdersIdTable.nth(i).locator("button.btn-primary").click();
            console.log(orderIdTableText);
            break;
        }
    }
    const ordersIdDetails = await page.locator("div.col-text").textContent();
    await expect(orderId.includes(ordersIdDetails)).toBeTruthy();



    await page.pause();
}
)

// test('@Webst Client App login', async ({ page }) => {
//    //js file- Login js, DashboardPage
//    const email = "anshika@gmail.com";
//    const productName = 'ZARA COAT 3';
//    const products = page.locator(".card-body");
//    await page.goto("https://rahulshettyacademy.com/client");
//    await page.locator("#userEmail").fill(email);
//    await page.locator("#userPassword").fill("Iamking@000");
//    await page.locator("[value='Login']").click();
//    await page.waitForLoadState('networkidle');
//    await page.locator(".card-body b").first().waitFor();
//    const titles = await page.locator(".card-body b").allTextContents();
//    console.log(titles); 
//    const count = await products.count();
//    for (let i = 0; i < count; ++i) {
//       if (await products.nth(i).locator("b").textContent() === productName) {
//          //add to cart
//          await products.nth(i).locator("text= Add To Cart").click();
//          break;
//       }
//    }
 
//    await page.locator("[routerlink*='cart']").click();
//    //await page.pause();
 
//    await page.locator("div li").first().waitFor();
//    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//    expect(bool).toBeTruthy();
//    await page.locator("text=Checkout").click();
 
//    await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
//    const dropdown = page.locator(".ta-results");
//    await dropdown.waitFor();
//    const optionsCount = await dropdown.locator("button").count();
//    for (let i = 0; i < optionsCount; ++i) {
//       const text = await dropdown.locator("button").nth(i).textContent();
//       if (text === " India") {
//          await dropdown.locator("button").nth(i).click();
//          break;
//       }
//    }
 
//    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
//    await page.locator(".action__submit").click();
//    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
//    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
//    console.log(orderId);
 
//    await page.locator("button[routerlink*='myorders']").click();
//    await page.locator("tbody").waitFor();
//    const rows = await page.locator("tbody tr");
 
 
//    for (let i = 0; i < await rows.count(); ++i) {
//       const rowOrderId = await rows.nth(i).locator("th").textContent();
//       if (orderId.includes(rowOrderId)) {
//          await rows.nth(i).locator("button").first().click();
//          break;
//       }
//    }
//    const orderIdDetails = await page.locator(".col-text").textContent();
//    expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
// });