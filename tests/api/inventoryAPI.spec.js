import { test, expect, request } from '@playwright/test';

test('Get Users API Test', async () => {
  const context = await request.newContext({
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'User-Agent': 'Mozilla/5.0'
    }
  });

  const response = await context.get('https://reqres.in/api/users?page=2');

  console.log('STATUS:', response.status());

  expect(response.status()).toBe(200);
});