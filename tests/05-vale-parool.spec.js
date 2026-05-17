// @ts-check
import { test, expect } from '@playwright/test';
import fs from 'fs';
import { attemptLogin } from './helpers/auth.js';

test.describe('Ülesanne 5: vale parooliga sisselogimine', () => {
  test('kuvab veateate, kui parool on vale', async ({ page }) => {
    await attemptLogin(page, {
      username: 'test.kasutaja',
      password: 'kindlasti-vale-parool-123!',
    });

    await expect(page).toHaveURL(/konto\.siseveeb\.voco\.ee/);

    const errorMessage = page.getByText('Sisselogimine ebaõnnestus', {
      exact: true,
    });
    await expect(errorMessage).toBeVisible();

    await expect(
      page.getByText('Sisselogimiseks kasutage siseveebi kasutajatunnust', {
        exact: false,
      }),
    ).toBeVisible();

    await expect(page.getByTestId('Kasutajatunnus_id')).toBeVisible();
    await expect(page.getByTestId('Parool_id')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sisene' })).toBeEnabled();

    fs.mkdirSync('screenshots', { recursive: true });
    await page.screenshot({
      path: 'screenshots/05-vale-parool-veateade.png',
      fullPage: true,
    });
  });
});
