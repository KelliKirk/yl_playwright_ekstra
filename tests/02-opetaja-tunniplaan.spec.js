// @ts-check
import { test, expect } from '@playwright/test';
import {
  TEACHERS,
  openTeacherSchedule,
  saveScreenshot,
  OPETAJAD_URL,
} from './helpers/tunniplaan.js';
import { testEach } from './helpers/testEach.js';

test.describe('Ülesanne 2: õpetajate tunniplaanid', () => {
  test('avab õpetajate tunniplaani nimekirja ja teeb üldise pildi', async ({
    page,
  }) => {
    await page.goto(OPETAJAD_URL, { waitUntil: 'networkidle' });

    await expect(
      page.getByRole('heading', { name: /TARTU RAKENDUSLIK KOLLEDŽ Kiosk/i }),
    ).toBeVisible();
    await expect(
      page.locator('a[href*="opetaja=66244"]'),
    ).toHaveAttribute('href', /opetaja=66244/);

    await saveScreenshot(page, '02-opetajad-nimekiri.png');
  });

  testEach(
    test,
    Object.entries(TEACHERS),
    ([name]) => `leiab õpetaja ${name} tunniplaani ja teeb pildi`,
    async ({ page }, [name, teacher]) => {
      await openTeacherSchedule(page, teacher);

      await expect(
        page.getByRole('heading', { name: teacher.displayName }),
      ).toBeVisible();
      await expect(page.getByText('esmaspäev', { exact: false })).toBeVisible();

      const safeName = teacher.displayName.replace(/\s+/g, '-').toLowerCase();
      await saveScreenshot(page, `02-opetaja-${safeName}.png`);
    },
  );
});
