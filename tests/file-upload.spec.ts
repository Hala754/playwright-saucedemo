
import { test } from '@playwright/test';
import { FileUploadPage } from '../pages/FileUploadPage';

test('Task 2.2 - Verify file upload', async ({ page }) => {
  test.setTimeout(60000);

  const fileUploadPage = new FileUploadPage(page);
  const filePath = 'test-upload.txt';

  await fileUploadPage.navigateToUploadPage();
  await fileUploadPage.uploadFile(filePath);
  await fileUploadPage.verifyUploadedFile('test-upload.txt');
});
