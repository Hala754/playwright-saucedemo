
import { Page, Locator, expect } from '@playwright/test';

export class FileUploadPage {
  readonly page: Page;
  readonly chooseFileButton: Locator;
  readonly uploadButton: Locator;
  readonly uploadedFileName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.chooseFileButton = page.locator('input[type="file"]');
    this.uploadButton = page.locator('#file-submit');
    this.uploadedFileName = page.locator('#uploaded-files');
  }

  async navigateToUploadPage() {
    await this.page.goto(
      'https://the-internet.herokuapp.com/upload'
    );
  }

  async uploadFile(filePath: string) {
    await this.chooseFileButton.setInputFiles(filePath);
    await this.uploadButton.click();
  }

  async verifyUploadedFile(fileName: string) {
    await expect(
      this.page.getByRole('heading', { name: 'File Uploaded!' })
    ).toBeVisible();

    await expect(this.uploadedFileName).toHaveText(fileName);
  }
}
