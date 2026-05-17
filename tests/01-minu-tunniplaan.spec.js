// @ts-check
import { test, expect } from '@playwright/test';
import { login, requireCredentials } from './helpers/auth.js';
import { openGroupSchedule, saveScreenshot } from './helpers/tunniplaan.js';

const credentials = requireCredentials();
const groupCode = process.env.VOCO_GROUP || 'VSO24';

test.describe('Ülesanne 1: oma tunniplaan', () => {
  test.skip(!credentials, 'Lisa .env faili VOCO_USER ja VOCO_PASSWORD');

  test('logib sisse, avab tunniplaani ja teeb pildi oma rühma plaanist', async ({
    page,
  }) => {
    await login(page, credentials);

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(/siseveeb\.voco\.ee/);

    await openGroupSchedule(page, groupCode);

    await expect(
      page.getByRole('heading', { name: new RegExp(groupCode, 'i') }),
    ).toBeVisible();
    await expect(page.getByText('tund', { exact: false }).first()).toBeVisible();

    await saveScreenshot(page, `01-minu-tunniplaan-${groupCode}.png`);
  });
});
