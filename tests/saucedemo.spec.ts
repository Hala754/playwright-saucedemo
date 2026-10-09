import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
test('SauceDemo end-to-end workflow', async ({ page }) => {

    await page.goto('');
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
    const productsPage = new ProductsPage(page);
    await expect(productsPage.verifyInventoryLoaded()).toBeTruthy();
    await productsPage.sortProducts('lohi');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99');
    await productsPage.addProductToCart();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart.html/);
    await page.locator('#checkout').click();
    await page.locator('#first-name').fill('Hala');
    await page.locator('#last-name').fill('Majthoub');
    await page.locator('#postal-code').fill('21110');
    await page.locator('#continue').click();
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await page.locator('#finish').click();
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});