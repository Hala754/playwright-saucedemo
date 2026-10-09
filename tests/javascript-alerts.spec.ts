import { test } from '@playwright/test';
import { JavaScriptAlertsPage } from '../pages/JavaScriptAlertsPage';

test('Task 2.3 - Handle JavaScript Alerts, Confirm and Prompt', async ({ page }) => {
  test.setTimeout(90000);

  const alertsPage = new JavaScriptAlertsPage(page);

  await alertsPage.navigate();
  await page.waitForTimeout(3000);

  await alertsPage.handleAlert();
  await page.waitForTimeout(3000);

  await alertsPage.handleConfirm();
  await page.waitForTimeout(3000);

  await alertsPage.handlePrompt();
  await page.waitForTimeout(10000);
});