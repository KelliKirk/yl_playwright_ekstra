// @ts-check
import { test, expect } from '@playwright/test';
import { OPETAJAD_URL } from './helpers/tunniplaan.js';

test.describe('Ülesanne 3: erinevad locatorid', () => {
  test('kasutab getByRole, getByText ja getByTestId', async ({ page }) => {
    await page.goto('https://konto.siseveeb.voco.ee/', {
      waitUntil: 'networkidle',
    });

    // getByTestId – loginivormi väljad (testIdAttribute: 'id' playwright.config.js-s)
    const username = page.getByTestId('Kasutajatunnus_id');
    const password = page.getByTestId('Parool_id');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    // getByRole – nupud ja pealkiri
    await expect(
      page.getByRole('button', { name: 'Sisene' }),
    ).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Unustasin parooli' }),
    ).toBeVisible();

    // getByText – juhendav tekst
    await expect(
      page.getByText('Sisselogimiseks kasutage siseveebi kasutajatunnust', {
        exact: false,
      }),
    ).toBeVisible();

    await page.goto(`${OPETAJAD_URL}&opetaja=66244`, {
      waitUntil: 'networkidle',
    });

    // getByRole – tunniplaani pealkiri
    await expect(
      page.getByRole('heading', { name: 'Max Frolov' }),
    ).toBeVisible();

    // getByText – nädala päev tunniplaanis
    await expect(page.getByText('esmaspäev', { exact: false })).toBeVisible();

    // getByTestId – kioski kuupäeva element (id atribuut, vt playwright.config.js)
    await expect(page.getByTestId('date')).toBeVisible();
  });
});
