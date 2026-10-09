import { test } from '@playwright/test';
import { DynamicLoadingPage } from '../pages/DynamicLoadingPage';

test('Task 2.1 - Verify dynamic loading completion and text', async ({ page }) => {
  // زيادة وقت الاختبار إلى 60 ثانية إذا كان الموقع بطيئاً
  test.setTimeout(60000);

  // تعريف الـ Page Object هنا بداخل الـ test
  const dynamicLoadingPage = new DynamicLoadingPage(page);

  // 1. الانتقال للصفحة
  await dynamicLoadingPage.navigateToExample1();

  // 2. الضغط على Start
  await dynamicLoadingPage.clickStart();

  // 3. التحقق من النص
  await dynamicLoadingPage.verifyFinishedText('Hello World!');
});