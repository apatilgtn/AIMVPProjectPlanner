import puppeteer from 'puppeteer';
import { test, expect, beforeAll, afterAll } from 'bun:test';

let browser;

beforeAll(async () => {
  browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
});

afterAll(async () => {
  if (browser) {
    await browser.close();
  }
});

test('App runs without crashing', async () => {
  const page = await browser.newPage();
  const response = await page.goto('http://localhost:5000');
  expect(response?.status()).toBe(200);
  await page.close();
});

test('API endpoints respond', async () => {
  const page = await browser.newPage();
  const response = await page.goto('http://localhost:5000/api/user');
  expect(response?.status()).toBe(401); // Expect unauthorized since we aren't logged in
  await page.close();
});
