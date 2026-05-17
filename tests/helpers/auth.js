// @ts-check

/** @typedef {import('@playwright/test').Page} Page */

const LOGIN_URL = 'https://konto.siseveeb.voco.ee/';

/**
 * @param {Page} page
 * @param {{ username: string; password: string }} credentials
 */
export async function login(page, { username, password }) {
  await page.goto(LOGIN_URL, { waitUntil: 'networkidle' });
  await page.getByTestId('Kasutajatunnus_id').fill(username);
  await page.getByTestId('Parool_id').fill(password);
  await page.getByRole('button', { name: 'Sisene' }).click();
  await page.waitForURL(/siseveeb\.voco\.ee/, { timeout: 60_000 });
}

/**
 * @param {Page} page
 * @param {{ username: string; password: string }} credentials
 */
export async function attemptLogin(page, { username, password }) {
  await page.goto(LOGIN_URL, { waitUntil: 'networkidle' });
  await page.getByTestId('Kasutajatunnus_id').fill(username);
  await page.getByTestId('Parool_id').fill(password);
  await page.getByRole('button', { name: 'Sisene' }).click();
}

const PLACEHOLDER_VALUES = new Set([
  'sinu.kasutajatunnus',
  'sinu-parool',
  '',
]);

export function requireCredentials() {
  const username = process.env.VOCO_USER?.trim();
  const password = process.env.VOCO_PASSWORD?.trim();
  if (
    !username ||
    !password ||
    PLACEHOLDER_VALUES.has(username) ||
    PLACEHOLDER_VALUES.has(password)
  ) {
    return null;
  }
  return { username, password };
}
