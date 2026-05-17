// @ts-check
import fs from 'fs';

/** @typedef {import('@playwright/test').Page} Page */

export const KIOSK_TUNNIPLAAN = '/veebivormid/kiosk/tunniplaan';
export const OPETAJAD_URL = `${KIOSK_TUNNIPLAAN}?tyyp=opetajad`;
export const GRUPID_URL = `${KIOSK_TUNNIPLAAN}?tyyp=grupid`;

/** Levinud õpperühmade ID-d kioski URL-is */
export const GROUP_IDS = {
  VSO24: '1888',
  ITA25: '2078',
  VSO25: '2030',
  ITS25: '2028',
};

/** @type {Record<string, { listLabel: string; displayName: string; id: string }>} */
export const TEACHERS = {
  'Aly Valvas': {
    listLabel: 'VALVAS, ALY',
    displayName: 'Aly Valvas',
    id: '39755',
  },
  'Maret Vaabel': {
    listLabel: 'VAABEL, MARET',
    displayName: 'Maret Vaabel',
    id: '62974',
  },
  'Max Frolov': {
    listLabel: 'FROLOV, MAX',
    displayName: 'Max Frolov',
    id: '66244',
  },
};

/**
 * @param {Page} page
 * @param {{ id: string; displayName: string; listLabel: string }} teacher
 */
export async function openTeacherSchedule(page, teacher) {
  const url = `${OPETAJAD_URL}&opetaja=${teacher.id}`;
  await page.goto(url, { waitUntil: 'networkidle' });
  await expectTeacherScheduleLoaded(page, teacher.displayName);
}

/**
 * @param {Page} page
 * @param {string} groupCode Õpperühma kood (nt ITA25)
 */
export async function openGroupSchedule(page, groupCode) {
  const groupId =
    process.env.VOCO_GROUP_ID || GROUP_IDS[groupCode.toUpperCase()];

  if (groupId) {
    await page.goto(`${GRUPID_URL}&grupp=${groupId}`, {
      waitUntil: 'networkidle',
    });
  } else {
    await page.goto(GRUPID_URL, { waitUntil: 'networkidle' });
    await page
      .locator(`a[href*="grupp="]`, { hasText: groupCode })
      .first()
      .click({ force: true });
    await page.waitForURL(/grupp=\d+/, { timeout: 30_000 });
  }

  await expectGroupScheduleLoaded(page, groupCode);
}

/**
 * @param {Page} page
 * @param {string} displayName
 */
export async function expectTeacherScheduleLoaded(page, displayName) {
  await page
    .getByRole('heading', { name: displayName })
    .waitFor({ state: 'visible' });
  await page.getByText('tund', { exact: false }).first().waitFor({
    state: 'visible',
  });
}

/**
 * @param {Page} page
 * @param {string} groupCode
 */
export async function expectGroupScheduleLoaded(page, groupCode) {
  await page
    .getByRole('heading', { name: new RegExp(groupCode, 'i') })
    .waitFor({ state: 'visible' });
  await page.getByText('tund', { exact: false }).first().waitFor({
    state: 'visible',
  });
}

/**
 * @param {Page} page
 * @param {string} fileName
 */
export async function saveScreenshot(page, fileName) {
  fs.mkdirSync('screenshots', { recursive: true });
  await page.screenshot({
    path: `screenshots/${fileName}`,
    fullPage: true,
  });
}
