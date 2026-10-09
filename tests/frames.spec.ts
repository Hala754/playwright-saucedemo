
import { test } from '@playwright/test';
import { FramesPage } from '../pages/FramesPage';

test('Task 2.4 - Verify Nested Frames', async ({ page }) => {
  const framesPage = new FramesPage(page);

  await framesPage.navigateToNestedFrames();
  await framesPage.verifyNestedFrames();
});
