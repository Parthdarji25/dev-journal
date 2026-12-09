import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

test.describe('learning directory', () => {
  test('lists topics A to Z with the track each belongs to', async ({ page }) => {
    await page.goto('/learning-directory');
    await expect(page.getByRole('heading', { level: 3, name: 'API Gateway' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'DOM Manipulation' })).toBeVisible();
    const dom = page.locator('li', { hasText: 'DOM Manipulation' });
    await expect(dom).toContainText('Frontend Development');
    // Letters without topics are disabled; letters with topics filter the list.
    await expect(page.getByRole('button', { name: 'Topics starting with Z' })).toBeDisabled();
    await page.getByRole('button', { name: 'Topics starting with D' }).click();
    await expect(page.getByRole('heading', { level: 3, name: 'API Gateway' })).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 3, name: 'DOM Manipulation' })).toBeVisible();
  });

  test('filters by track and reveals explanation and links', async ({ page }) => {
    await page.goto('/learning-directory');
    await page
      .getByRole('group', { name: 'Filter by track' })
      .getByRole('button', { name: /Backend/ })
      .click();
    await expect(page.getByRole('heading', { level: 3, name: 'DOM Manipulation' })).toHaveCount(0);
    await page
      .getByRole('group', { name: 'Filter by track' })
      .getByRole('button', { name: /Frontend/ })
      .click();
    await page.getByRole('button', { name: 'Show explanation and links' }).click();
    const link = page.getByRole('link', { name: /Introduction to the DOM/ });
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toHaveAttribute('target', '_blank');
  });

  test('a topic anchor opens that topic', async ({ page }) => {
    await page.goto('/learning-directory#frontend-development--dom-manipulation');
    await expect(page.getByRole('link', { name: /Introduction to the DOM/ })).toBeVisible();
  });
});
