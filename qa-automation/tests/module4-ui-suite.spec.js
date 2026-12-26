import { test, expect } from '@playwright/test';

test.describe('Список рецептів на головній сторінці', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('перша картка списку рецептів видима', async ({ page }) => {
    const recipeCards = page.locator('article');

    // Перевіряємо непорожність списку одним асертом на кількість (12 карток на першій сторінці)
    await expect(recipeCards).toHaveCount(12);

    // Вибір за позицією .first() тут законний, оскільки вимога стосується саме першої картки в списку, а не конкретного рецепта
    await expect(recipeCards.first()).toBeVisible();
  });

  test('перехід на наступну сторінку розблоковує кнопку попередньої сторінки', async ({ page }) => {
    // Локатори знайдені через DevTools за семантичними атрибутами aria-label
    const prevPageButton = page.locator('button[aria-label="previous page"]');
    const nextPageButton = page.locator('button[aria-label="next page"]');

    await expect(prevPageButton).toBeDisabled();
    await nextPageButton.click();
    await expect(prevPageButton).toBeEnabled();
  });
});