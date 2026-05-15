import {test,expect} from '@playwright/test';

test('verify',async ({request}) =>{
  const response = await request.post('/api/users',{
    data:
    {
      "name": "Alice"
    }
  });

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body.id).toBeDefined();
  //OR   expect(typeof body.id).toBe('number');
  expect(body.name).toBe("Alice");
})

test('successful login', async({page}) => {
   await page.goto('/login');
   await page.fill('#email', 'testemail@id.com');
   await page.fill('#email', 'password');
   await page.locator('button').click();
   await expect(page).toHaveURL('/.*dashboard');
})

import {page, expect} from '@playwright/test'

test('login', async ({page}) =>{
  await page.goto('/login');
  await page.fill('#email','test@gmail.com');
  await page.fill('#email','test@password.com');
  await page.getByRole('button:has-text("Login")').click();

  await page.toHaveURL('^/*dashboard');

  await expect(page.getByRole(locator).toContainText('Welcome Alice'))
})