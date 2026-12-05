import { test, expect } from '@playwright/test';

test.describe('Вхід у Tasteorama', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
  });

  test('успішний вхід переводить на головну сторінку', async ({ page }) => {
    const emailField = page.locator('#email');
    const passwordField = page.locator('#password');
    const submitButton = page.locator('button[type="submit"]');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill(process.env.TEST_PASSWORD);
    await submitButton.click();

    await expect(page).toHaveURL('/');
  });

  test('неправильний пароль показує помилку і не переводить на головну', async ({ page }) => {
    const emailField = page.locator('#email');
    const passwordField = page.locator('#password');
    const submitButton = page.locator('button[type="submit"]');
    const errorToast = page.locator('[role="alert"]');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill('WrongPassword123!');
    await submitButton.click();

    // Текст повідомлення про помилку авторизації статичний і не містить змінних даних, тому використовуємо точний збіг toHaveText
    await expect(errorToast).toBeVisible();
    await expect(errorToast).toHaveText('UnauthorizedError');
    await expect(page).toHaveURL('/auth/login');
  });
});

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