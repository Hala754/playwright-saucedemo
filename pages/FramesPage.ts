
import { Page, expect } from '@playwright/test';

export class FramesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToNestedFrames() {
    await this.page.goto(
      'https://the-internet.herokuapp.com/nested_frames'
    );
  }

  async verifyNestedFrames() {
    const topFrame = this.page.frameLocator('frame[name="frame-top"]');

    await expect(
      topFrame.frameLocator('frame[name="frame-left"]').locator('body')
    ).toHaveText('LEFT');

    await expect(
      topFrame.frameLocator('frame[name="frame-middle"]').locator('body')
    ).toHaveText('MIDDLE');

    await expect(
      topFrame.frameLocator('frame[name="frame-right"]').locator('body')
    ).toHaveText('RIGHT');

    await expect(
      this.page.frameLocator('frame[name="frame-bottom"]').locator('body')
    ).toHaveText('BOTTOM');
  }
}
