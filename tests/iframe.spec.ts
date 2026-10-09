import { test } from '@playwright/test';
import { IFramePage } from '../pages/IFramePage';

test('Task 2.4 - Verify iFrame editor', async ({ page }) => {
  const iframePage = new IFramePage(page);

  test.setTimeout(60000);

  await iframePage.navigateToIFrame();
  console.log('Page opened');

  await iframePage.verifyEditorVisible();
  console.log('Editor visible');

  await iframePage.verifyEditorContent();
  console.log('Content verified');
});