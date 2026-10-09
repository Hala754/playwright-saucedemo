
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
    await this.startButton.click();
  }

  async verifyFinishedText(expectedText: string) {
    await expect(this.loadingSpinner).toBeVisible();
    await expect(this.loadingSpinner).toBeHidden();
    await expect(this.finishText).toBeVisible();
    await expect(this.finishText).toHaveText(expectedText);
  }
}
