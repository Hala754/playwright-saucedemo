
import { Page, Locator, expect } from '@playwright/test';

export class DynamicLoadingPage {
  readonly page: Page;
  readonly startButton: Locator;
  readonly loadingSpinner: Locator;
  readonly finishText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.startButton = page.locator('#start button');
    this.loadingSpinner = page.locator('#loading');
    this.finishText = page.locator('#finish h4');
  }

  async navigateToExample1() {
    await this.page.goto(
      'https://the-internet.herokuapp.com/dynamic_loading/1'
    );
  }

async clickStart() {
  await expect(this.startButton).toBeVisible();
  await this.startButton.click();
  await expect(this.loadingSpinner).toBeVisible();
}

async verifyFinishedText(expectedText: string) {
  await expect(this.finishText).toBeVisible({ timeout: 20000 });
  await expect(this.finishText).toHaveText(expectedText);
}

}
