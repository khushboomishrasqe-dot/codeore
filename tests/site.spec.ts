import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects, services } from '../lib/content';

const routes = [
  '/', '/services', '/work', '/about', '/founder', '/contact', '/demo', '/planner', '/privacy', '/terms',
  ...services.map(entry => '/services/' + entry.slug), ...projects.map(entry => '/work/' + entry.slug), '/missing-page'
];

for (const route of routes) {
  test('renders ' + route + ' on desktop and mobile', async ({ page }) => {
    const id = route === '/' ? 'home' : route.slice(1).replaceAll('/', '-');
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const [device, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]] as const) {
      await page.setViewportSize({ width, height });
      const response = await page.goto(route);
      expect(response?.status()).toBe(route === '/missing-page' ? 404 : 200);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: 'artifacts/' + device + '/' + id + '.jpg', fullPage: id !== 'home', type: 'jpeg', quality: 85 });
      if (id === 'home') {
        await page.locator('#offer').screenshot({ path: 'artifacts/' + device + '/home-offer.jpg', type: 'jpeg', quality: 85, style: '.site-header { visibility: hidden !important; }' });
        await page.locator('#qa').screenshot({ path: 'artifacts/' + device + '/home-qa.jpg', type: 'jpeg', quality: 85, style: '.site-header { visibility: hidden !important; }' });
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await page.screenshot({ path: 'artifacts/' + device + '/home-full.jpg', fullPage: true, type: 'jpeg', quality: 85,
          style: 'main > .section, main > .story { content-visibility: visible !important; }' });
      }
    }
    expect(errors).toEqual([]);
  });
}

test('checks required viewport widths', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const heading = await page.locator('h1').evaluate(node => node.getBoundingClientRect().toJSON());
    expect(heading.right).toBeLessThanOrEqual(width);
    expect(heading.left).toBeGreaterThanOrEqual(0);
  }
});

test('validates desktop and mobile navigation, services, and FAQ', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Toggle services menu' });
  await menu.click();
  await expect(page.locator('#services-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#services-menu')).toBeHidden();
  await menu.click();
  await page.locator('#services-menu').getByRole('link', { name: 'Quality assurance' }).click();
  await expect(page).toHaveURL(/quality-assurance/);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('dialog').getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.goto('/services');
  await page.getByText('What is the free homepage demo?').click();
  await expect(page.getByText('A personalized homepage concept that shows')).toBeVisible();
});

test('personalizes the offer and changes the scroll story and service previews', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('See your business in the concept').fill('Marigold Studio');
  await expect(page.getByText('Marigold Studio', { exact: true })).toHaveCount(3);
  await page.getByRole('button', { name: 'Play preview' }).click();
  await expect(page.getByRole('button', { name: 'Pause preview' })).toBeVisible();
  await page.getByRole('button', { name: 'Mobile', exact: true }).click();
  await expect(page.getByText('Good to go.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Form', exact: true }).click();
  await expect(page.getByText('Every product begins with an idea.')).toBeVisible();
  await page.getByRole('button', { name: /E-commerce/ }).click();
  await page.getByRole('button', { name: 'Add to bag' }).click();
  await expect(page.getByText('Item added. Bag restored.')).toBeVisible();
});

test('plays all seven QA scenarios', async ({ page }) => {
  await page.goto('/#qa');
  const qa = page.locator('.qa');
  const place = qa.getByRole('button', { name: 'Place order' });
  await place.click();
  await place.click();
  await expect(qa.getByText('2 orders recorded')).toBeVisible();
  await qa.getByRole('button', { name: 'After' }).click();
  await place.click();
  await expect(place).toBeDisabled();
  await expect(qa.getByText('1 order recorded')).toBeVisible();

  await qa.getByRole('button', { name: 'Form validation' }).click();
  await qa.getByRole('button', { name: 'Submit form' }).click();
  await expect(qa.getByText('Enter an email address like')).toBeVisible();

  await qa.getByRole('button', { name: 'Text overflow' }).click();
  await qa.getByRole('button', { name: 'Switch to small screen' }).click();
  await expect(qa.locator('.narrow-example')).toHaveClass(/wraps/);

  await qa.getByRole('button', { name: 'Localization' }).click();
  await qa.getByRole('button', { name: 'Switch language' }).click();
  await expect(qa.locator('p[lang=hi]')).toBeVisible();

  await qa.getByRole('button', { name: 'Cart recovery' }).click();
  await qa.getByRole('button', { name: 'Simulate disconnect' }).click();
  await expect(qa.getByText('Connection restored. 2 items')).toBeVisible();

  await qa.getByRole('button', { name: 'Loading & errors' }).click();
  await qa.getByRole('button', { name: 'Simulate failed load' }).click();
  await qa.getByRole('button', { name: 'Retry' }).click();
  await expect(qa.getByText('Loaded on retry.')).toBeVisible();

  await qa.getByRole('button', { name: 'Button states' }).click();
  await expect(qa.getByRole('button', { name: 'Continue' })).toBeDisabled();
  await qa.getByLabel('Use these preferences').check();
  await qa.getByRole('button', { name: 'Continue' }).click();
  await expect(qa.getByText('Preferences saved.')).toBeVisible();
});

test('reviews, edits and downloads a project brief', async ({ page }) => {
  await page.goto('/planner?service=quality-assurance');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.enquiry-form').getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Testing', exact: true }).click();
  const next = page.getByRole('button', { name: 'Continue', exact: true });
  await next.click();
  await page.getByLabel('Business or idea name').fill('QA Studio');
  await next.click();
  await expect(page.getByRole('button', { name: 'Quality assurance' })).toHaveAttribute('aria-pressed','true');
  await next.click();
  await page.getByRole('button', { name: 'Minimal' }).click();
  await next.click();
  await page.getByRole('button', { name: 'Localization coverage' }).click();
  await next.click();
  await page.getByRole('button', { name: 'Help me scope it' }).click();
  await next.click();
  await page.getByRole('button', { name: 'Flexible' }).click();
  await next.click();
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Email address').fill('tester@example.com');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Review brief' }).click();
  await expect(page.getByText('QA Studio', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Edit Business', exact: true }).click();
  await page.getByLabel('Business or idea name').fill('Revised Studio');
  await page.getByRole('button', { name: 'Review brief' }).click();
  await expect(page.getByText('Revised Studio')).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download project brief' }).click()]);
  expect(download.suggestedFilename()).toBe('codeoren-project-brief.txt');
});

for (const type of ['contact', 'demo'] as const) {
  test('downloads a valid ' + type + ' enquiry', async ({ page }) => {
    await page.goto('/' + type);
    await page.getByLabel('Your name').fill('Test Person');
    await page.getByLabel('Email address').fill('tester@example.com');
    if (type === 'demo') await page.getByLabel('Business name').fill('QA Studio');
    else await page.getByLabel('How can we help?').fill('Build an e-commerce website for my company.');
    await page.getByRole('checkbox').check();
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download enquiry' }).click()]);
    expect(download.suggestedFilename()).toBe('codeoren-enquiry.txt');
    await expect(page.getByRole('status')).toContainText('download');
  });
}

test('enquiry endpoint rejects invalid data and reports missing delivery', async ({ request, baseURL }) => {
  expect((await request.post('/api/enquiry', { data: {} })).status()).toBe(403);
  const headers = { origin: baseURL! };
  expect((await request.post('/api/enquiry', { data: {}, headers })).status()).toBe(422);
  const response = await request.post('/api/enquiry', { headers, data: {
    name: 'Test Person', email: 'tester@example.com', consent: true, type: 'contact', message: 'This is a local test enquiry.',
  }});
  expect(response.status()).toBe(503);
  expect((await response.json()).message).toContain('isn’t configured');
});

test('portfolio controls and next project navigation', async ({ page }) => {
  await page.goto('/work/vipani');
  await page.getByRole('button', { name: 'Pantry' }).click();
  await expect(page.getByRole('button', { name: 'Pantry' })).toHaveAttribute('aria-pressed','true');
  await page.getByRole('link', { name: 'Explore project' }).click();
  await expect(page).toHaveURL(/mama-and-peaches/);
});

test('robots, sitemap and Open Graph endpoints respond', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain('Disallow: /');
  const sitemap = await request.get('/sitemap.xml');
  expect(await sitemap.text()).toContain('/work/oxa-fleet');
  const image = await request.get('/opengraph-image');
  expect(image.headers()['content-type']).toContain('image/png');
});

test('accessibility checks for core routes', async ({ page }) => {
  for (const path of ['/', '/work/vipani', '/services/website-development', '/founder', '/demo', '/planner']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(results.violations, path).toEqual([]);
  }
});

test('desktop plays and pauses the horizon film', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const film = page.locator('.summit video');
  await expect.poll(()=>film.evaluate(v=>(v as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
  await page.getByRole('button',{name:'Pause background video'}).click();
  await expect(film).toHaveJSProperty('paused',true);
  await page.getByRole('button',{name:'Play background video'}).click();
  await expect(film).toHaveJSProperty('paused',false);
});




test('game input check records route and extra input', async ({ page }) => {
  await page.goto('/services/quality-assurance');
  const game = page.locator('.game-check');
  await game.getByRole('button', { name: 'Tile 3', exact: true }).click();
  for (const tile of [1, 2, 5, 8, 9]) {
    await game.getByRole('button', { name: 'Tile ' + tile + ', next', exact: true }).click();
  }
  await expect(game.getByRole('status')).toContainText('Accepted inputs 5 · Other inputs 1');
  await game.getByRole('button', { name: 'Reset input test' }).click();
  await expect(game.getByRole('status')).toContainText('Accepted inputs 0');
});

