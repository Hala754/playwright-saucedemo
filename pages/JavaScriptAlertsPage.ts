import { Page, Locator, expect } from '@playwright/test';

export class JavaScriptAlertsPage {
  readonly page: Page;
  readonly alertButton: Locator;
  readonly confirmButton: Locator;
  readonly promptButton: Locator;
  readonly result: Locator;

  constructor(page: Page) {
    this.page = page;
    this.alertButton = page.getByRole('button', { name: 'Click for JS Alert' });
    this.confirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
    this.promptButton = page.getByRole('button', { name: 'Click for JS Prompt' });
    this.result = page.locator('#result');
  }

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  }

  async handleAlert() {
    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });

    await this.alertButton.click();
    await expect(this.result).toHaveText('You successfully clicked an alert');
  }

  async handleConfirm() {
    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });

    await this.confirmButton.click();
    await expect(this.result).toHaveText('You clicked: Ok');
  }

  async handlePrompt() {
    this.page.once('dialog', async dialog => {
      await dialog.accept('Hello Playwright');
    });

    await this.promptButton.click();
    await expect(this.result).toHaveText('You entered: Hello Playwright');
  }
}