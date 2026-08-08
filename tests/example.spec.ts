import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Contact us' }).click();
  await  
  await page.getByRole('textbox', { name: 'Name' }).fill('arun jose');
  await .click();
  await page.getByRole('textbox', { name: 'Email', exact: true }).fill('arun@email');
  await .click();
  await page.getByRole('textbox', { name: 'Subject' }).fill('test subject');
  await .click();
  await page.getByRole('textbox', { name: 'Your Message Here' }).fill('contact msg');
  await .click();
  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('pic.png');
  
  await.click();
  await expect().toBeVisible();
});