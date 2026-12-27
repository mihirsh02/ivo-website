import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PRIMARY_ROUTES = ['./', './portal', './features', './ecosystem', './privacy', './docs', './changelog', './download'];

test.describe('Ivo Website Quality Gates', () => {
  for (const route of PRIMARY_ROUTES) {
    test(`renders ${route} cleanly and passes axe-core a11y`, async ({ page }) => {
      // Animated demos change frame by frame, so check the settled, reduced-motion version of the page.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
      expect(accessibilityScanResults.violations).toEqual([]);
    });
  }

  test('loads the site stylesheet from the GitHub Pages base path', async ({ page }) => {
    const stylesheetResponse = page.waitForResponse((response) =>
      response.request().resourceType() === 'stylesheet' &&
      new URL(response.url()).pathname.startsWith('/ivo-website/_astro/'),
    );

    await page.goto('./');

    expect((await stylesheetResponse).status()).toBe(200);
  });

  test('home page leads with the product promise', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Your AI desk');
    await expect(page.getByRole('link', { name: 'Download for Windows' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'View on GitHub' })).toHaveCount(0);
  });

  test('Products menu links to Ivo Portal', async ({ page, isMobile }) => {
    await page.goto('./');

    if (isMobile) {
      // Phones get a flat list in the drawer. The drawer hydrates on demand (client:media),
      // so retry the tap until it opens.
      const drawer = page.getByRole('navigation', { name: 'Mobile navigation' });
      await expect(async () => {
        await page.getByRole('button', { name: 'Open navigation menu' }).click();
        await expect(drawer).toBeVisible({ timeout: 1000 });
      }).toPass();
      await expect(drawer.getByRole('link', { name: 'Ivo Portal' })).toHaveAttribute('href', /\/portal$/);
      return;
    }

    // On desktop the dropdown is hidden until the button is hovered or focused,
    // so its links are not in the accessibility tree until then.
    await page.getByRole('button', { name: 'Products' }).hover();
    const portalLink = page
      .getByRole('navigation', { name: 'Primary navigation' })
      .getByRole('link', { name: /Ivo Portal/ });
    await expect(portalLink).toBeVisible();
    await expect(portalLink).toHaveAttribute('href', /\/portal$/);
  });

  test('portal page leads with its own promise', async ({ page }) => {
    await page.goto('./portal');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Calls and chats');
  });

  test('hero demo animates while on screen', async ({ page }) => {
    await page.goto('./');
    const demo = page.getByRole('img', { name: /short animation of Ivo at work/ });
    await demo.scrollIntoViewIfNeeded();
    // the typed text in the input row changes over time
    const input = demo.locator('p').first();
    const first = await input.textContent();
    await expect.poll(async () => input.textContent(), { timeout: 8000 }).not.toBe(first);
  });

  test('download page points at the real repository', async ({ page }) => {
    await page.goto('./download');
    const href = await page.getByRole('link', { name: 'Get the latest release' }).getAttribute('href');
    expect(href).toContain('github.com/mihirsh02/ivo');
  });

  test('handles 404 route gracefully', async ({ page }) => {
    const response = await page.goto('./non-existent-route-12345');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  });

  test('respects prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('keyboard navigation reaches skip link', async ({ page }) => {
    await page.goto('./');
    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'Skip to main content' });
    await expect(skipLink).toBeFocused();
  });
});
