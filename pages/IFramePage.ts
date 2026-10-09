
import { Page, FrameLocator, expect } from '@playwright/test';

export class IFramePage {
  readonly page: Page;
  readonly editorFrame: FrameLocator;

  constructor(page: Page) {
    this.page = page;
    this.editorFrame = page.frameLocator('#mce_0_ifr');
  }

  async navigateToIFrame() {
    await this.page.goto('https://the-internet.herokuapp.com/iframe');
  }



async verifyEditorVisible() {
  const editor = this.editorFrame.locator('body#tinymce');

  console.log('Checking iFrame editor visibility...');
  await expect(editor).toBeVisible({ timeout: 10000 });
  console.log('iFrame editor is visible.');
}

async verifyEditorContent() {
  const frame = this.page.frameLocator('#mce_0_ifr');

  await expect(frame.locator('body'))
    .toContainText('Your content goes here.', { timeout: 5000 });
}



  async enterText(text: string) {
    const editor = this.editorFrame.locator('body#tinymce');

    await editor.click();
    await editor.fill(text);

    await expect(editor).toHaveText(text);
  }
}
