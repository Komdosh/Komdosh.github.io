const { test, expect } = require('@playwright/test');
const path = require('node:path');

test.beforeEach(async ({ page }) => {
  // Serve the published build in isolation. No analytics or third-party requests.
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== 'https://site.test') return route.abort();
    if (url.pathname !== '/' && !url.pathname.startsWith('/dist/')) return route.fulfill({ status: 404 });
    const file = url.pathname === '/' ? 'index.html' : url.pathname;
    await route.fulfill({ path: path.join(__dirname, '../..', file) });
  });
  await page.goto('https://site.test/');
  await expect(page.locator('h1')).toContainText('Andrey Tabakov');
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

test('the profile loads its artwork and places projects before work history', async ({ page }) => {
  await expect(page.locator('base')).toHaveAttribute('href', '/dist/');
  await expect(page.locator('.position')).toHaveText('Head of Engineering at Lookstream');
  await expect(page.locator('main h2')).toHaveText(['Selected projects', 'Experience', 'Research']);
  await expect(page.locator('main img')).toHaveCount(4);
  await expect.poll(() => page.locator('img').evaluateAll(
    images => images.every(image => image.complete && image.naturalWidth > 0)
  )).toBe(true);
  await expect(page.locator('nav a')).toHaveText(['Projects', 'Experience', 'Research']);
  await expect(page.locator('footer a[href="https://github.com/Komdosh"]')).toHaveCount(1);
});

test('all three projects link directly to their repositories', async ({ page }) => {
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects-title')).toBeInViewport();
  const projects = page.locator('.projects a');
  await expect(projects.locator('h3')).toHaveText(['Komnet', 'Agent Tools', 'music-chore']);
  for (const repo of ['komnet', 'agent-tools', 'music-chore']) {
    const link = page.locator('.projects a[href="https://github.com/Komdosh/' + repo + '"]');
    await expect(link).toBeVisible();
  }
  await expect(projects.nth(1)).toContainText('43,674');
  await expect(page.getByRole('link', { name: 'All projects' })).toHaveAttribute('href', 'https://github.com/Komdosh?tab=repositories');
});

test('language switching works throughout the page and with the keyboard', async ({ page }) => {
  await page.getByRole('button', { name: 'Русский' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('h1')).toContainText('Андрей Табаков');
  await expect(page.locator('main h2')).toHaveText(['Мои проекты', 'Опыт', 'Исследования']);
  await expect(page.locator('.projects')).toContainText('сообщение');
  await expect(page.locator('#experience')).toContainText('врачи');
  await expect(page.locator('#research')).toContainText('Извлечений в секунду');
  await expect(page.locator('footer h2')).toHaveText('Связаться со мной');
  await page.getByRole('button', { name: 'English' }).press('Enter');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText('Andrey Tabakov');
});

test('experience expands, research cites the benchmark, contact links work', async ({ page }) => {
  await expect(page.locator('article h3')).toHaveText(['Lookstream', 'Tabula.io', 'Aluna Health']);
  await page.locator('summary').click();
  await expect(page.locator('details p')).toBeVisible();
  await expect(page.locator('details p')).toContainText('Siemens');
  await expect(page.locator('figure strong')).toHaveText(['+60%', '+20%']);
  await expect(page.locator('figcaption')).toContainText('MultiQueues');
  await expect(page.locator('#research a').first()).toHaveAttribute('href', /OptimizationOfData\.pdf$/);
  await page.getByRole('link', {name: 'Contact', exact: true}).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('footer h2')).toBeInViewport();
  for (const protocol of ['mailto', 'tel']) {
    const link = page.locator('footer a[href^="' + protocol + ':"]');
    await expect(link).toHaveAttribute('href', protocol + ':' + (await link.innerText()).trim());
  }
  await page.getByRole('link', {name: 'Komdosh', exact: true}).click();
  await expect(page.locator('h1')).toBeInViewport();
});

test('mobile navigation closes on Escape and after selecting a destination', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const toggle = page.getByRole('button', {name: 'Menu'});
  await toggle.click();
  await expect(page.locator('nav')).toBeVisible();
  await toggle.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(page.locator('nav')).toBeHidden();
  await toggle.click();
  await page.getByRole('link', {name: 'Research', exact: true}).click();
  await expect(page).toHaveURL(/#research$/);
  await expect(page.locator('#research h2')).toBeInViewport();
  await expect(page.locator('nav')).toBeHidden();
});

test('both languages fit narrow phones, tablets and desktops', async ({ page }) => {
  for (const lang of ['English', 'Русский']) {
    await page.getByRole('button', {name: lang}).click();
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.evaluate(() => document.fonts.ready);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const tops = await page.locator('.art').evaluateAll(items => items.map(el => el.getBoundingClientRect().top));
      expect(new Set(tops).size).toBe(width < 721 ? 3 : 1);
    }
  }
});
