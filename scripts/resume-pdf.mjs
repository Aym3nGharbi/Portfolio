import { chromium } from '@playwright/test';

const preview = process.env.PORTFOLIO_PREVIEW ?? 'http://127.0.0.1:4321/Portfolio/';
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL });
try {
  const page = await browser.newPage();
  const response = await page.goto(new URL('about/resume/', preview).href);
  if (!response?.ok()) throw new Error('The résumé preview is unavailable.');
  await page.locator('.resume-paper').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: 'public/aymen-gharbi-resume.pdf', preferCSSPageSize: true, tagged: true });
} finally {
  await browser.close();
}
