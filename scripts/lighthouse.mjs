import { chromium } from '@playwright/test';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { mkdir, writeFile } from 'node:fs/promises';

const base = process.env.PORTFOLIO_PREVIEW ?? 'http://127.0.0.1:4321/Portfolio/';
const chrome = await launch({
  chromePath: process.env.PORTFOLIO_CHROME_PATH ?? chromium.executablePath(),
  chromeFlags: ['--headless=new', '--no-first-run', '--disable-background-networking'],
});
const reports = 'artifacts/lighthouse';
const scores = {};
try {
  await mkdir(reports, {recursive: true});
  for (const [name, path] of [['home',''],['projects','projects/'],['alertgraph','projects/alertgraph/'],['caeea','experience/caeea/']]) {
    const result = await lighthouse(new URL(path, base).href, {
      port: chrome.port,
      output: ['html','json'],
      onlyCategories: ['performance','accessibility','best-practices','seo'],
      logLevel: 'error',
    });
    if (!result) throw new Error('No Lighthouse result for ' + name);
    const [report, json] = result.report;
    const categories = Object.values(result.lhr.categories);
    scores[name] = Object.fromEntries(categories.map(({id,score}) => [id, score === null ? null : Math.round(score * 100)]));
    await writeFile(reports + '/' + name + '.html', report);
    await writeFile(reports + '/' + name + '.json', json);
  }
  await writeFile(reports + '/scores.json', JSON.stringify(scores, null, 2) + '\n');
  console.table(scores);
} finally {
  chrome.kill();
}
