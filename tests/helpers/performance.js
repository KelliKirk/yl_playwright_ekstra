// @ts-check

/** @typedef {import('@playwright/test').Page} Page */

/**
 * Mõõdab lehe laadimisaega performance API abil (performance.now / Navigation Timing).
 * @param {Page} page
 * @param {string} url
 */
export async function measurePageLoad(page, url) {
  const wallClockStart = Date.now();

  await page.goto(url, { waitUntil: 'load' });

  const wallClockMs = Date.now() - wallClockStart;

  const navigationTiming = await page.evaluate(() => {
    const [nav] = performance.getEntriesByType('navigation');
    if (!nav) {
      return null;
    }
    return {
      domContentLoadedMs: nav.domContentLoadedEventEnd - nav.startTime,
      loadEventMs: nav.loadEventEnd - nav.startTime,
      durationMs: nav.duration,
    };
  });

  const cdpMetrics = await getCdpPerformanceMetrics(page);

  return { wallClockMs, navigationTiming, cdpMetrics };
}

/**
 * Playwrighti CDP kaudu Performance.getMetrics (ülesande "page.metrics()" analoog).
 * @param {Page} page
 */
export async function getCdpPerformanceMetrics(page) {
  const client = await page.context().newCDPSession(page);
  await client.send('Performance.enable');
  const { metrics } = await client.send('Performance.getMetrics');
  await client.detach();

  const pick = (name) => metrics.find((m) => m.name === name)?.value;

  return {
    Timestamp: pick('Timestamp'),
    Documents: pick('Documents'),
    Frames: pick('Frames'),
    JSEventListeners: pick('JSEventListeners'),
    Nodes: pick('Nodes'),
    LayoutCount: pick('LayoutCount'),
    RecalcStyleCount: pick('RecalcStyleCount'),
    LayoutDuration: pick('LayoutDuration'),
    RecalcStyleDuration: pick('RecalcStyleDuration'),
    ScriptDuration: pick('ScriptDuration'),
    TaskDuration: pick('TaskDuration'),
    JSHeapUsedSize: pick('JSHeapUsedSize'),
    JSHeapTotalSize: pick('JSHeapTotalSize'),
  };
}
