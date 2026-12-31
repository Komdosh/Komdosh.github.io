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
  await expect(page.locator('app-experience h3')).toHaveText(['Lookstream', 'Tabula.io', 'Aluna Health']);
  await expect(page.locator('app-personal-info')).toContainText('CTO at Tabula.io');
  await expect(page.locator('app-research')).toContainText('60% more removals');
  await expect(page.locator('app-research a').first()).toHaveAttribute('href', /OptimizationOfData\.pdf$/);
  await expect(page.locator('base')).toHaveAttribute('href', '/dist/');
  const links = page.locator('a[data-nav-section]');
  await expect(links).toHaveText(['About me', 'Experience', 'Projects', 'Research']);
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
  await expect(page.locator('.owl-item.active h2')).toContainText('приватный репозиторий');
  await expect(page.locator('app-research')).toContainText('60%');
  await expect(page.locator('app-research h2')).toHaveText('Исследования');
  await expect(page.locator('app-experience')).toContainText('врачи');
  await page.getByRole('button', { name: 'English' }).press('Enter');
  await expect(page.locator('app-personal-info .name')).toHaveText('Andrey Tabakov');
});

test('work history stays in order and the Russian profile fits narrow screens', async ({ page }) => {
  const cards = page.locator('.highlights > .col-md-4');
  const tops = await cards.evaluateAll(items => items.map(item => item.getBoundingClientRect().top));
  expect(tops).toHaveLength(3);
  expect(new Set(tops).size).toBe(1);
  await page.getByRole('button', { name: 'Русский' }).click();
  await page.setViewportSize({ width: 320, height: 720 });
  await page.locator('app-experience summary').click();
  await expect(page.locator('app-experience details p')).toBeVisible();
  await expect(page.locator('app-experience details')).toContainText('Siemens');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('project navigation and carousel work', async ({ page }) => {
  await page.locator('[data-nav-section="projects"]').click();
  await expect(page.locator('#slider')).toBeInViewport();
  const slide = page.locator('.owl-item.active');
  for (const [name, repo] of [
    ['Komnet', 'komnet'], ['Agent Tools', 'agent-tools'],
    ['music-chore', 'music-chore']
  ]) {
    if (name !== 'Komnet') await page.locator('.owl-next').click();
    await expect(slide.locator('h1')).toHaveText(name);
    if (name === 'Agent Tools') await expect(slide).toContainText('43,674');
    await expect(slide.locator('a')).toHaveAttribute('href', 'https://github.com/Komdosh/' + repo);
  }
});

test('mobile navigation opens and scrolls to research', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.js-fh5co-nav-toggle').click();
  await page.locator('[data-nav-section="research"]').click();
  await expect(page.locator('[data-section="research"]')).toBeInViewport();
  await expect(page.locator('#navbar')).toBeHidden();
});
