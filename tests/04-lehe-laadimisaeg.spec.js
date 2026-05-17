// @ts-check
import { test, expect } from '@playwright/test';
import { measurePageLoad } from './helpers/performance.js';
import { OPETAJAD_URL, GRUPID_URL } from './helpers/tunniplaan.js';

const BASE = 'https://siseveeb.voco.ee';

test.describe('Ülesanne 4: lehe laadimisaeg', () => {
  test('mõõdab kiosk ja tunniplaani lehtede laadimisaega', async ({ page }) => {
    const pagesToMeasure = [
      { label: 'Kiosk avaleht', url: `${BASE}/veebivormid/kiosk` },
      { label: 'Õpetajate tunniplaan', url: `${BASE}${OPETAJAD_URL}` },
      { label: 'Gruppide tunniplaan', url: `${BASE}${GRUPID_URL}` },
    ];

    for (const target of pagesToMeasure) {
      const { wallClockMs, navigationTiming, cdpMetrics } =
        await measurePageLoad(page, target.url);

      console.log(`\n--- ${target.label} ---`);
      console.log(`Wall clock: ${wallClockMs} ms`);
      console.log('Navigation Timing:', navigationTiming);
      console.log('CDP Performance metrics:', cdpMetrics);

      expect(wallClockMs).toBeGreaterThan(0);
      expect(wallClockMs).toBeLessThan(60_000);
      expect(navigationTiming).not.toBeNull();
      expect(navigationTiming.loadEventMs).toBeGreaterThan(0);
      expect(cdpMetrics.Documents).toBeGreaterThan(0);
    }
  });

  test('mõõdab laadimisaega performance.now() abil lehel', async ({ page }) => {
    const url = `${BASE}${OPETAJAD_URL}`;

    const wallStart = Date.now();
    await page.goto(url, { waitUntil: 'networkidle' });
    const wallMs = Date.now() - wallStart;

    const perfMs = await page.evaluate(() => {
      const start = performance.now();
      const [nav] = performance.getEntriesByType('navigation');
      const loadMs = nav ? nav.loadEventEnd - nav.startTime : 0;
      const heading = document.querySelector('h1, h2, h3');
      return {
        loadMs,
        hasHeading: Boolean(heading),
        checkMs: performance.now() - start,
      };
    });

    console.log(`Lehe laadimine (performance.now / Navigation Timing): ${perfMs.loadMs} ms`);
    console.log(`Lehe laadimine (wall clock): ${wallMs} ms`);
    console.log('DOM kontroll:', perfMs);

    expect(wallMs).toBeGreaterThan(0);
    expect(perfMs.loadMs).toBeGreaterThan(0);
    expect(perfMs.hasHeading).toBe(true);
  });
});
