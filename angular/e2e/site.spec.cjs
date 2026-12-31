const { test, expect } = require('@playwright/test');
const path = require('node:path');

test.beforeEach(async ({ page }) => {
  // Load the published files offline without contacting analytics or external sites.
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== 'https://site.test') return route.abort();
    if (url.pathname !== '/' && !url.pathname.startsWith('/dist/')) return route.fulfill({ status: 404 });
    const file = url.pathname === '/' ? 'index.html' : url.pathname;
    await route.fulfill({ path: path.join(__dirname, '../..', file) });
  });
  await page.goto('https://site.test/');
  await expect(page.locator('app-personal-info .name')).toHaveText('Andrey Tabakov');
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

test('the Pages entry point loads all sections and local images', async ({ page }) => {
  await expect(page.locator('.person .position')).toHaveText('Head of Engineering at Lookstream');
  await expect(page.locator('app-experience h3')).toHaveText([
    'Lookstream', 'Tabula.io', 'Aluna Health', 'Biarum', 'PrismHR', 'Siemens'
  ]);
  await expect(page.locator('base')).toHaveAttribute('href', '/dist/');
  const links = page.locator('a[data-nav-section]');
  await expect(links).toHaveCount(5);
  for (const section of await links.evaluateAll(items => items.map(item => item.dataset.navSection))) {
    await expect(page.locator(`[data-section="${section}"]`)).toHaveCount(1);
  }
  await expect(page.locator('app-footer a[href="https://github.com/Komdosh"]')).toHaveCount(1);
  await expect.poll(() => page.locator('app-root img').evaluateAll(
    images => images.length > 0 && images.every(image => image.naturalWidth > 0)
  )).toBe(true);
});

test('language changes reach the profile, experience and projects', async ({ page }) => {
  await page.getByRole('button', { name: 'Русский' }).click();
  await expect(page.locator('app-personal-info .name')).toHaveText('Андрей Табаков');
  await expect(page.locator('app-experience h2')).toHaveText('Опыт');
  await expect(page.locator('.person .position')).toHaveText('Руководитель разработки в Lookstream');
  await expect(page.locator('app-experience')).toContainText('С июля 2021 по декабрь 2025');
  await expect(page.locator('.owl-item.active h2')).toContainText('сообщения');
  await expect(page.locator('app-programming')).toContainText('На Rust');
  await expect(page.locator('app-skills')).toContainText('Инфраструктура');
  await page.getByRole('button', { name: 'English' }).press('Enter');
  await expect(page.locator('app-personal-info .name')).toHaveText('Andrey Tabakov');
});

test('work history stays in order and the Russian profile fits narrow screens', async ({ page }) => {
  const cards = page.locator('.fh5co-press-item');
  const tops = await cards.evaluateAll(items => items.map(item => item.getBoundingClientRect().top));
  for (let i = 0; i < tops.length; i += 2) expect(tops[i]).toBe(tops[i + 1]);
  await page.getByRole('button', { name: 'Русский' }).click();
  await page.setViewportSize({ width: 320, height: 720 });
  await expect(page.locator('app-programming h2')).toHaveText('На чём я пишу');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('project navigation and carousel work', async ({ page }) => {
  await page.locator('[data-nav-section="projects"]').click();
  await expect(page.locator('#slider')).toBeInViewport();
  const slide = page.locator('.owl-item.active');
  for (const [name, repo] of [
    ['Komnet', 'komnet'], ['Agent Tools', 'agent-tools'],
    ['music-chore', 'music-chore'], ['Publications', 'Publications']
  ]) {
    if (name !== 'Komnet') await page.locator('.owl-next').click();
    await expect(slide.locator('h1')).toHaveText(name);
    await expect(slide.locator('a')).toHaveAttribute('href', 'https://github.com/Komdosh/' + repo);
  }
});

test('mobile navigation opens and scrolls to skills', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.js-fh5co-nav-toggle').click();
  await page.locator('[data-nav-section="skills"]').click();
  await expect(page.locator('[data-section="skills"]')).toBeInViewport();
  await expect(page.locator('#navbar')).toBeHidden();
});
