import { test, expect } from "@playwright/test";

const USERNAME = process.env.TEST_USER_USERNAME ?? "standard_user";
const PASSWORD = process.env.TEST_USER_PASSWORD ?? "pizza123";

test.describe("Smoke OmniPizza (M01)", () => {
    test("TC - 01 - Successful login using valid user credentials", async({page}) =>{
        
        await page.goto("/");

        await page.getByTestId("username-desktop").fill(USERNAME);
        await page.getByTestId("password-desktop").fill(PASSWORD);
        await page.getByTestId("market-MX");
        await page.getByTestId("login-button-desktop").click();

        //await expect(page).toHaveURL("/catalog");
        //await expect(page).toHaveURL(/\/catalog/);
        const pizzaCards = page.locator("[data-testid^='pizza-card-']");
        await expect(pizzaCards.first()).toBeVisible();
         // ------
        const hawaian = await pizzaCards.nth(3).innerText();
        console.log(hawaian + "\n------");
        // -----------------
        const funghi = await pizzaCards.filter({hasText: 'Funghi'}).textContent();
        console.log(funghi + "\n-------");
        //---------
        const count = await pizzaCards.count();
        expect(count).toBeGreaterThan(0);
        expect(count).toBeGreaterThanOrEqual(1);
        console.log(count + " pizza cards found");
       
    })
});