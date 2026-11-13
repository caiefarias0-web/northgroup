import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const cases = [
  { name: 'desktop', width: 1456, height: 840, exits: [15, 30, 45, 62, 80] },
  { name: 'mobile', width: 390, height: 844, exits: [45] }
];

await fs.mkdir('artifacts/visual', { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = [];
for (const view of cases) {
  const page = await browser.newPage({ viewport: { width: view.width, height: view.height }, deviceScaleFactor: 1 });
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(5000);
  await page.screenshot({ path: `artifacts/visual/${view.name}-hero-entry.png`, clip: { x: 0, y: 0, width: view.width, height: view.height } });
  const geometry = await page.evaluate(() => {
    const scene = document.querySelector('[data-hero-scene]');
    const fecho = document.querySelector('[data-fecho]');
    return {
      sceneHeight: scene?.offsetHeight || 0,
      viewportWidth: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      fechoTop: fecho?.getBoundingClientRect().top || 0,
      heroVisible: Boolean(scene && getComputedStyle(scene).visibility !== 'hidden'),
      compass: Boolean(document.querySelector('.compass-art')),
      nav: Boolean(document.querySelector('.north-nav'))
    };
  });
  const maxScroll = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - innerHeight));
  const heroScroll = await page.evaluate(() => Math.max(0, document.querySelector('[data-hero-scene]')?.offsetHeight - innerHeight));
  for (const percent of view.exits) {
    await page.evaluate(({ ratio, distance }) => window.scrollTo(0, Math.round(distance * ratio)), { ratio: percent / 100, distance: heroScroll });
    await page.waitForTimeout(450);
    await page.screenshot({ path: `artifacts/visual/${view.name}-exit-${percent}.png`, clip: { x: 0, y: 0, width: view.width, height: view.height } });
  }
  await page.locator('#direcao').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `artifacts/visual/${view.name}-fecho.png`, clip: { x: 0, y: 0, width: view.width, height: view.height } });
  const overflow = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, bodyScrollWidth: document.body.scrollWidth }));
  report.push({ ...view, geometry, maxScroll, heroScroll, overflow, consoleErrors, pageErrors });
  await page.close();
}
await browser.close();
await fs.writeFile('artifacts/visual/report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
