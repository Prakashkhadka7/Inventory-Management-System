import { expect, test } from '@playwright/test';
import { login, mockApi, testUser } from './api-mock';

test.describe('Login', () => {
  test('a logged-out user is sent to the login page', async ({ page }) => {
    await mockApi(page);

    await page.goto('/stockitems');

    await expect(page).toHaveURL(/\/login\?returnUrl=%2Fstockitems/);
    await expect(page.getByText('Sign In')).toBeVisible();
  });

  test('valid credentials open the dashboard and keep the session', async ({ page }) => {
    const { loginRequests } = await mockApi(page);
    await page.goto('/login');

    await login(page, 'admin', 'secret');

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.locator('ion-title', { hasText: 'Dashboard' })).toBeVisible();
    expect(loginRequests[0].postDataJSON()).toEqual({ email: 'admin', password: 'secret' });

    const token = await page.evaluate(() => localStorage.getItem('accessToken'));
    expect(token).toBe(testUser.token);
  });

  test('wrong credentials show the API error and stay on the login page', async ({ page }) => {
    await mockApi(page, { loginOk: false });
    await page.goto('/login');

    await login(page, 'admin', 'wrong');

    await expect(page.locator('ion-alert')).toContainText('Invalid username or password');
    await expect(page).toHaveURL(/\/login/);
  });

  test('an empty password never reaches the API', async ({ page }) => {
    const { loginRequests } = await mockApi(page);
    await page.goto('/login');

    await login(page, 'admin', '');

    await expect(page).toHaveURL(/\/login/);
    expect(loginRequests).toHaveLength(0);
  });
});
