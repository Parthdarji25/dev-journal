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

test.describe('directory modal', () => {
  test('desktop: opens a centred modal with explanation and links, closes with Esc', async ({
    page,
  }) => {
    await page.goto('/learning-directory');
    const card = page.locator('li', { hasText: 'DOM Manipulation' });
    await card.getByRole('button', { name: 'Show explanation and links' }).click();
    const dialog = page.getByRole('dialog', { name: 'DOM Manipulation' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Introduction to the DOM/ })).toBeVisible();
    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    // Centred card, not full width.
    expect(box!.width).toBeLessThan(700);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(card.getByRole('button', { name: 'Show explanation and links' })).toBeFocused();
  });

  test('closes with the close button and with a click on the backdrop', async ({ page }) => {
    await page.goto('/learning-directory');
    const open = page.getByRole('button', { name: 'Show explanation and links' }).first();
    await open.click();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await open.click();
    await page.mouse.click(5, 5);
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });
});

test.describe('directory modal on a phone', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('is a full-width sheet that fits the screen and scrolls inside', async ({ page }) => {
    await page.goto('/learning-directory');
    await page.getByRole('button', { name: 'Show explanation and links' }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.width).toBeLessThanOrEqual(375);
    expect(box!.y + box!.height).toBeLessThanOrEqual(667);
    const close = page.getByRole('button', { name: 'Close' });
    const closeBox = await close.boundingBox();
    expect(closeBox!.width).toBeGreaterThanOrEqual(44);
    expect(closeBox!.height).toBeGreaterThanOrEqual(44);
    // The page behind does not scroll sideways.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await close.click();
    await expect(dialog).toHaveCount(0);
  });
});
