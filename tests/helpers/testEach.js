// @ts-check

/**
 * Jesti test.each() analoog Playwrightis.
 * @template T
 * @param {import('@playwright/test').TestType} testFn
 * @param {T[]} cases
 * @param {(item: T, index: number) => string} titleFn
 * @param {(fixtures: import('@playwright/test').PlaywrightTestArgs & import('@playwright/test').PlaywrightTestOptions & import('@playwright/test').PlaywrightWorkerArgs & import('@playwright/test').PlaywrightWorkerOptions, item: T, index: number) => Promise<void>} bodyFn
 */
export function testEach(testFn, cases, titleFn, bodyFn) {
  cases.forEach((item, index) => {
    testFn(titleFn(item, index), async ({ page }) => {
      await bodyFn({ page }, item, index);
    });
  });
}
