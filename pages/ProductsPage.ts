import { Page, Locator } from '@playwright/test';
export class ProductsPage {

    private inventoryItems: Locator;
    private sortDropdown: Locator;
    private addToCartButton: Locator;
    constructor(private page: Page) {

        this.inventoryItems = page.locator('.inventory_item');
        this.sortDropdown = page.locator('.product_sort_container');
        this.addToCartButton = page.locator('[data-test^="add-to-cart-"]').first();
}
async verifyInventoryLoaded() {
    return await this.inventoryItems.count() > 0;
}
async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
}
async addProductToCart() {
    await this.addToCartButton.click();
}
}