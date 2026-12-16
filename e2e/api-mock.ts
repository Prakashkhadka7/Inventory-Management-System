import { Page, Request, Route } from '@playwright/test';

// The API lives on another domain, so the browser needs CORS headers to accept the stubbed answers.
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
};

const reply = (route: Route, json: unknown, status = 200) =>
  route.request().method() === 'OPTIONS'
    ? route.fulfill({ status: 204, headers: cors })
    : route.fulfill({ status, json, headers: cors });

export const testUser = { id: '1', name: 'Test User', token: 'e2e-token' };

/**
 * Stubs the REST API so the tests never touch the live backend.
 * Returns the login requests the app sent, for checking what it posted.
 */
export async function mockApi(page: Page, { loginOk = true } = {}) {
  const loginRequests: Request[] = [];

  await page.route('**/api/login', (route) => {
    if (route.request().method() === 'POST') loginRequests.push(route.request());
    return loginOk
      ? reply(route, testUser)
      : reply(route, { message: 'Invalid username or password' }, 422);
  });
  // Any other API call gets an empty, successful answer.
  await page.route(/\/api\/(?!login)/, (route) => reply(route, { data: [] }));

  return { loginRequests };
}

export async function login(page: Page, username: string, password: string) {
  await page.getByPlaceholder('Enter username').fill(username);
  await page.getByPlaceholder('Enter password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}
