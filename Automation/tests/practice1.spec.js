const {test, expect} = require('@playwright/test');

test.only('login', async ({browser})=>
{
    const context = await browser.newContext();
    const LoginPage = await context.newPage();
    await LoginPage.goto("https://rahulshettyacademy.com/client/#/auth/login");


    const RegisterHere = LoginPage.locator(".login-wrapper-footer-text a");
    const FirstName = LoginPage.locator("#firstName");
    const LastName = LoginPage.locator("#lastName");
    const emailField = LoginPage.locator("[type='email']")
    const phoneNumber = LoginPage.locator("#userMobile")
    const passwordField = LoginPage.locator("[placeholder='Passsword']")
    const ConfirmPassword = LoginPage.locator("[placeholder='Confirm Passsword']")
    const registerButton = LoginPage.locator("#login")
    const checkBox = LoginPage.locator("input[type='checkbox']")
    const verifyRegestration = LoginPage.locator("h1.headcolor")
    const loginButton = LoginPage.locator("button.btn")
    const enterPassword = LoginPage.locator("[placeholder*=passsword]")

    const verifyLogin = LoginPage.locator("label.m-2")
    const productTitles = LoginPage.locator("h5 b")


    const name = "lala"
    const surname = "mumu"
    const email = "qqwedrf.baba@superman.com"
    const number = "9876543210"
    const password = "Ilove#Supergirl69"


    await RegisterHere.click();
    await FirstName.fill(name);
    await LastName.fill(surname);
    await emailField.fill(email);
    await phoneNumber.fill(number);
    await passwordField.fill(password)
    await ConfirmPassword.fill(password)
    await checkBox.click();
    await registerButton.click();

    await expect(verifyRegestration).toContainText("Created")
    console.log(await verifyRegestration.textContent())

    await loginButton.click();
    await emailField.fill(email);
    await enterPassword.fill(password);
    await registerButton.click();

    await expect (verifyLogin).toContainText("User can only see maximum 9 products on a page")
    console.log(await verifyLogin.textContent())

    console.log(await productTitles.nth(1).textContent())
    console.log(await productTitles.first().textContent())
    console.log(await productTitles.last().textContent())
    const allTitles = await productTitles.allTextContents();
    console.log(allTitles)


}
)