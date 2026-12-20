import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const navigation = ['Home','Experience','Projects','Research','Security Labs','Credentials','About & CV','Contact'];
const routes = [
  '', 'experience/', 'projects/', 'research/', 'security-labs/', 'credentials/', 'about/', 'contact/', 'about/resume/',
  'experience/caeea/', 'experience/parcel-content/', 'projects/alertgraph/', 'projects/azure-zero-trust/', 'projects/wazuh-soc/',
  'projects/ids-ai/', 'projects/ai-assisted-security/', 'projects/aes-crypto/', 'projects/antiquechain/', 'projects/mobile-network-monitoring/', 'projects/hadoop-kerberos-security/',
];
const a11yTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test('desktop navigation, routes, assets, search metadata and internal links', async ({ page, request, baseURL }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const paths = new Map<string, Set<string>>();
  const checked = new Set<string>();
  for (const route of routes) {
    const response = await page.goto('./' + route);
    expect(response?.ok()).toBe(true);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://aym3ngharbi.github.io/Portfolio/' + route);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/Portfolio\/social\.png$/);
    paths.set(new URL(page.url()).pathname, new Set(await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id))));
    const duplicateIds = await page.locator('[id]').evaluateAll(nodes => nodes.length - new Set(nodes.map(node => node.id)).size);
    expect(duplicateIds, route).toBe(0);
    const links = await page.locator('a[href], img[src], script[src], link[rel="stylesheet"], link[rel="icon"], link[rel="sitemap"], link[rel="preload"]')
      .evaluateAll(nodes => nodes.map(node => node.getAttribute('href') ?? node.getAttribute('src')));
    for (const link of links) if (link) checked.add(new URL(link, page.url()).href);
  }
  const origin = new URL(baseURL!).origin;
  for (const address of checked) {
    const link = new URL(address);
    if (link.origin !== origin) continue;
    expect(link.pathname, address).toMatch(/^\/Portfolio\//);
    if (link.hash) expect(paths.get(link.pathname)?.has(decodeURIComponent(link.hash.slice(1))), address).toBe(true);
    if (!paths.has(link.pathname)) expect((await request.get(link.href)).ok(), address).toBe(true);
  }
  await page.goto('./');
  const nav = page.getByRole('navigation', { name: 'Primary', exact: true });
  for (const label of navigation) await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible();
  expect(await request.get('./not-a-page/').then(response => response.status())).toBe(404);
  await expect((await request.get('./robots.txt')).text()).resolves.toContain('Portfolio/sitemap-index.xml');
  expect(errors).toEqual([]);
});

test('external links announce a new tab and local links keep their navigation behavior', async ({ page, baseURL, context }) => {
  const preview = new URL(baseURL!);
  const publishedOrigin = 'https://aym3ngharbi.github.io';
  for (const route of [...routes, 'not-a-page/']) {
    await page.goto('./' + route);
    const anchors = await page.locator('a[href]').evaluateAll(nodes => nodes.map(node => {
      const anchor = node as HTMLAnchorElement;
      const description = anchor.getAttribute('aria-describedby');
      return {
        href: anchor.href,
        target: anchor.target,
        rel: Array.from(anchor.relList),
        download: anchor.hasAttribute('download'),
        description: description ? document.getElementById(description)?.textContent : undefined,
      };
    }));
    for (const anchor of anchors) {
      const target = new URL(anchor.href);
      const onPortfolio = (target.origin === preview.origin || target.origin === publishedOrigin)
        && (target.pathname === preview.pathname.slice(0, -1) || target.pathname.startsWith(preview.pathname));
      const external = ['https:', 'http:'].includes(target.protocol) && !onPortfolio && !anchor.download;
      const label = route + ' → ' + anchor.href;
      expect(anchor.target, label).toBe(external ? '_blank' : '');
      if (external) {
        expect(anchor.rel, label).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
        expect(anchor.description, label).toBe('Opens in a new tab.');
      }
    }
  }

  await page.goto('./projects/antiquechain/');
  const demo = page.getByRole('link', { name: 'Open external demo', exact: true });
  await expect(demo).toHaveAccessibleDescription('Opens in a new tab.');
  const demoUrl = 'https://aym3ngharbi.github.io/AntiqueChain-DApp/';
  let sentReferrer: string | undefined;
  await context.route(demoUrl, async route => {
    sentReferrer = route.request().headers().referer;
    await route.fulfill({ contentType: 'text/html', body: '<title>External demo</title>' });
  });
  const [tab] = await Promise.all([page.waitForEvent('popup'), demo.click()]);
  await expect(tab).toHaveURL(demoUrl);
  expect(await tab.evaluate(() => window.opener === null)).toBe(true);
  expect(sentReferrer).toBeUndefined();
  await tab.close();
  await expect(page).toHaveURL(/\/Portfolio\/projects\/antiquechain\/$/);
  await page.getByRole('link', { name: 'Evidence', exact: true }).click();
  await expect(page).toHaveURL(/antiquechain\/#evidence$/);
  await page.getByRole('link', { name: 'Back to projects', exact: true }).click();
  await expect(page).toHaveURL(/\/Portfolio\/projects\/$/);
  expect(context.pages()).toHaveLength(1);
});

test('contact shows a native email link and the existing contact channels', async ({ page }) => {
  await page.goto('./contact/');
  const email = page.getByRole('link', { name: 'agharbi326@gmail.com', exact: true });
  await expect(email).toBeVisible();
  await expect(email).toHaveAttribute('href', 'mailto:agharbi326@gmail.com');
  await expect(email).not.toHaveAttribute('target', /.+/);
  await expect(email).not.toHaveAttribute('download');
  await expect(page.getByRole('link', { name: 'Connect on LinkedIn' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View GitHub profile' })).toBeVisible();
  await expect(page.locator('main form')).toHaveCount(0);
  await page.getByRole('link', { name: 'View CV', exact: true }).click();
  await expect(page).toHaveURL(/\/Portfolio\/about\/#resume$/);
});

test('catalogue combines domain, technology and search and supports reset', async ({ page }) => {
  await page.goto('./projects/');
  await expect(page.getByText('9 projects shown')).toBeVisible();
  await page.getByLabel('Domain', { exact: true }).selectOption('Cloud security');
  await expect(page.getByText('1 project shown')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Azure Zero Trust Infrastructure' })).toBeVisible();
  await page.getByLabel('Technology', { exact: true }).selectOption('Solidity');
  await expect(page.getByText('No projects match these filters.')).toBeVisible();
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await page.getByRole('searchbox').fill('network QoS indicators');
  await expect(page.getByText('1 project shown')).toBeVisible();
  await expect(page.getByRole('heading', {name:'4G/5G Network Monitoring'})).toBeVisible();
  await expect(page.getByRole('heading', {name:'Featured projects'})).toBeHidden();
  await page.getByRole('button', {name:'Reset filters'}).click();
  await expect(page.getByRole('link', {name:'Open external demo: AntiqueChain'})).toHaveAttribute('href', 'https://aym3ngharbi.github.io/AntiqueChain-DApp/');
});

test('capabilities are keyboard-operable and link to related work', async ({ page }) => {
  await page.goto('./');
  const trigger = page.getByRole('link', {name:'Identity & Access Management', exact:true});
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-current', 'true');
  await expect(page.getByRole('heading', {name:'Identity & Access Management'})).toBeVisible();
  await expect(page.getByRole('heading', {name:'Security Operations', exact:true})).toBeHidden();
  await expect(page.getByRole('region', {name:'Identity & Access Management'}).getByRole('link', {name:'Conditional Access Effective Exposure Analyzer'})).toHaveAttribute('href', '/Portfolio/experience/caeea/');
});

test('Hadoop is discoverable through projects, labs and capabilities', async ({ page }) => {
  const title = 'Hadoop & Kerberos Security Lab';
  const path = '/Portfolio/projects/hadoop-kerberos-security/';
  await page.goto('./projects/');
  await page.getByLabel('Domain', { exact: true }).selectOption('Infrastructure security');
  await page.getByLabel('Technology', { exact: true }).selectOption('Kerberos');
  await page.getByRole('searchbox').fill('WebHDFS Podman');
  await expect(page.getByText('1 project shown')).toBeVisible();
  await page.getByRole('link', {name:'Read case study: ' + title}).click();
  await expect(page).toHaveURL(new RegExp(path + '$'));
  await expect(page.getByRole('heading', {name:title, level:1})).toBeVisible();

  await page.goto('./security-labs/');
  await expect(page.getByRole('link', {name:title, exact:true})).toHaveAttribute('href', path);
  await page.goto('./research/');
  await expect(page.getByRole('link', {name:title, exact:true})).toHaveCount(0);
  await page.goto('./');
  for (const domain of ['Identity & Access Management','Cloud & Infrastructure Security','DevSecOps & Automation']) {
    await page.getByRole('link', {name:domain, exact:true}).click();
    await expect(page.getByRole('region', {name:domain}).getByRole('link', {name:title})).toHaveAttribute('href', path);
  }
});

test('Hadoop documents the assessment, hardening and bounded validation', async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('./projects/hadoop-kerberos-security/');
  await expect(page).toHaveTitle('Hadoop & Kerberos Security Lab | Aymen Gharbi');
  for (const name of ['Project overview','My contribution','Hadoop security explorer','Engineering decisions','Implementation','Results','Evidence explorer','Limitations','Lessons learned']) {
    await expect(page.getByRole('heading', {name, exact:true})).toBeVisible();
  }
  await expect(page.getByText('Developed by Aymen Gharbi and Safa Marzouk.')).toBeVisible();
  await expect(page.getByRole('list', {name:'Original assessment request flow'})).toContainText('NameNode');
  const explorer = page.getByRole('list', {name:'Hadoop security assessment stages'});
  const steps = [
    ['Identity','Authorization relied on an unverified identity'],
    ['Impact','Confidentiality and integrity of the synthetic fixture'],
    ['Hardening','Kerberos establishes the identity boundary'],
    ['Validation','Unauthenticated requests were rejected'],
    ['Podman deployment','Repeatable deployment and verification'],
  ];
  for (const [label, heading] of steps) {
    const step = explorer.getByRole('link', {name:label, exact:true});
    await step.focus();
    await page.keyboard.press('Enter');
    await expect(step).toHaveAttribute('aria-current','step');
    await expect(page.getByRole('heading', {name:heading})).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  }
  await expect(page.getByRole('list', {name:'Hardened lab request flow'})).toContainText('Podman · DataNode');
  await expect(page.getByText('Hadoop KMS', {exact:true}).last()).toBeVisible();
  await expect(page.getByText('Bundle lifecycle and checks')).toBeVisible();
  const results = page.getByRole('table', {name:/Original WebHDFS assessment/});
  await expect(results.getByRole('row', {name:/Unauthorized read/}).getByRole('cell')).toHaveText(['HTTP 200 OK','HTTP 401']);
  await expect(results.getByRole('row', {name:/Unauthorized replacement/}).getByRole('cell')).toHaveText(['HTTP 201 Created','HTTP 401']);
  expect((await new AxeBuilder({page}).withTags(a11yTags).analyze()).violations).toEqual([]);
});

test('Hadoop evidence distinguishes original captures from diagrams', async ({ page }) => {
  await page.goto('./projects/hadoop-kerberos-security/');
  const evidence = page.getByRole('region', {name:'Evidence explorer'});
  await expect(evidence.getByText('Authentic capture', {exact:true})).toHaveCount(2);
  await expect(evidence.getByText('Conceptual illustration', {exact:true})).toHaveCount(1);
  const readback = evidence.getByRole('button', {name:'Enlarge Synthetic transaction readback'});
  await readback.click();
  const dialog = page.getByRole('dialog', {name:'Evidence viewer'});
  const capture = dialog.getByRole('img');
  await expect(capture).toHaveAccessibleName(/synthetic transaction 2.*9999/);
  await expect.poll(() => capture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await dialog.getByRole('button', {name:'Next'}).click();
  await expect(capture).toHaveAccessibleName(/401 Authentication required/);
  await expect.poll(() => capture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  expect((await new AxeBuilder({ page }).include('dialog').withTags(a11yTags).analyze()).violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(readback).toBeFocused();
});

test('case studies expose real controls and boundaries', async ({ page }) => {
  await page.goto('./projects/alertgraph/');
  await page.getByRole('link', {name:'V1 pair results'}).click();
  await expect(page.getByRole('table',{name:/pair classification/})).toContainText('73.3%');
  await page.getByRole('link', {name:'V1 graph results'}).click();
  await expect(page.getByRole('table',{name:/reconstruction/})).toContainText('55,794');
  await page.getByRole('link', {name:'V2 status'}).click();
  await expect(page.getByText(/Training readiness: false/)).toBeVisible();

  await page.goto('./experience/caeea/');
  await page.getByRole('link', {name:'Resolve', exact:true}).click();
  await expect(page.getByRole('heading',{name:'Resolve the effective context'})).toBeVisible();
  await expect(page.locator('.stats')).toContainText('1,867');

  await page.goto('./experience/parcel-content/');
  await page.getByRole('link', {name:'Infrastructure', exact:true}).click();
  await expect(page.getByRole('region', {name:'Infrastructure', exact:true})).toContainText('Entity Framework Core');

  await page.goto('./projects/azure-zero-trust/');
  await page.getByRole('link', {name:'Observability', exact:true}).click();
  await expect(page.getByRole('heading', {name:'Diagnostic logs'})).toBeVisible();

  await page.goto('./projects/wazuh-soc/');
  await page.getByRole('link', {name:'Recovery', exact:true}).click();
  await expect(page.getByRole('heading', {name:/Technical recovery/})).toBeVisible();
  await expect(page.getByText(/post-remediation monitoring before formal closure/)).toBeVisible();

  await page.goto('./projects/ids-ai/');
  await page.getByRole('link', {name:'Evaluation', exact:true}).click();
  await expect(page.getByRole('meter')).toHaveCount(4);
  await expect(page.getByText('93.30%', {exact:true})).toBeVisible();

  await page.goto('./projects/aes-crypto/');
  await page.getByRole('link', {name:'Block 2', exact:true}).click();
  await expect(page.getByText('5086cb9b507219ee95db113a917678b2')).toBeVisible();
});

test('evidence dialog supports next, previous, Escape and focus return', async ({ page }) => {
  await page.goto('./projects/alertgraph/');
  const open = page.getByRole('button', {name:'Enlarge Synthetic investigation overview'});
  await open.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', {name:'Evidence viewer'});
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button',{name:'Close'})).toBeFocused();
  await expect(dialog.getByText('2 of 3')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByText('3 of 3')).toBeVisible();
  await expect(dialog.getByRole('img')).toBeVisible();
  await dialog.getByRole('button', {name:'Previous'}).click();
  await expect(dialog.getByText('2 of 3')).toBeVisible();
  const a11y = await new AxeBuilder({ page }).include('dialog').withTags(a11yTags).analyze();
  expect(a11y.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await dialog.getByRole('button',{name:'Close'}).click();
  await expect(dialog).toBeHidden();
});

test('credentials have four official badges and the CV downloads as a PDF', async ({ page, request }) => {
  await page.goto('./credentials/');
  await expect(page.getByRole('link', {name:/Verify /})).toHaveCount(4);
  await expect(page.getByRole('img')).toHaveCount(4);
  for (const icon of await page.getByRole('img').all()) {
    await icon.scrollIntoViewIfNeeded();
    await expect.poll(() => icon.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(10);
  }
  await expect(page.getByText('Professional certification', {exact:true})).toHaveCount(1);
  await expect(page.getByText('Course credential', {exact:true})).toHaveCount(3);
  await page.goto('./');
  await page.getByRole('link', {name:'View CV', exact:true}).click();
  await expect(page).toHaveTitle('About & CV | Aymen Gharbi');
  await expect(page.getByRole('heading', {name:'About & CV', exact:true})).toBeVisible();
  await expect(page.getByRole('heading', {name:'CV', exact:true})).toBeVisible();
  await expect(page.getByRole('navigation', {name:'Footer'}).getByRole('link', { name: 'About & CV' })).toBeVisible();
  await expect(page.getByRole('link', {name:'Download CV'})).toHaveAttribute('download', '');
  await page.getByRole('link', {name:'View CV', exact:true}).click();
  await expect(page).toHaveURL(/\/Portfolio\/about\/resume\/$/);
  await expect(page).toHaveTitle('CV | Aymen Gharbi');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'CV | Aymen Gharbi');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /English CV/);
  await expect(page.getByRole('heading', {name:'Aymen Gharbi'})).toBeVisible();
  await expect(page.getByRole('heading', {name:'Technical Skills'})).toBeVisible();
  await expect(page.getByRole('link', {name:'agharbi326@gmail.com'})).toHaveAttribute('href', 'mailto:agharbi326@gmail.com');
  const download = page.waitForEvent('download');
  await page.getByRole('link', {name:'Download CV'}).click();
  expect((await download).suggestedFilename()).toBe('aymen-gharbi-resume.pdf');
  const pdf = await request.get('./aymen-gharbi-resume.pdf');
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('mobile navigation, keyboard skip and reduced motion', async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('./');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', {name:'Skip to content'});
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await expect(page.getByRole('button', {name:'Pause motion'})).toBeHidden();
  await expect(page.locator('.pulse').first()).toHaveCSS('animation-name', 'none');
  const menu = page.locator('.mobile-nav summary');
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('navigation', {name:'Primary mobile'})).toBeVisible();
  await expect(page.getByRole('navigation', {name:'Primary mobile'}).getByRole('link', {name:'About & CV', exact:true})).toBeVisible();
  await page.getByRole('navigation', {name:'Primary mobile'}).getByRole('link', {name:'Research'}).click();
  await expect(page.getByRole('heading', {name:'Security research'})).toBeVisible();
});

test('motion can be paused and resumed', async ({ page }) => {
  await page.goto('./');
  const control = page.getByRole('button', {name:'Pause motion'});
  await expect(control).toHaveAttribute('aria-pressed', 'false');
  await control.click();
  await expect(control).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.pulse').first()).toHaveCSS('animation-play-state', 'paused');
  await control.click();
  await expect(page.locator('.pulse').first()).toHaveCSS('animation-play-state', 'running');
  await page.locator('#projects').scrollIntoViewIfNeeded();
  await expect(page.locator('.pulse').first()).toHaveCSS('animation-play-state', 'paused');
});

for (const route of routes) test('automated accessibility /' + route, async ({ page }) => {
  await page.goto('./' + route);
  const result = await new AxeBuilder({page}).withTags(a11yTags).analyze();
  expect(result.violations).toEqual([]);
});

test('content and navigation remain available with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  try {
    const page = await context.newPage();
    await page.goto(new URL('projects/alertgraph/',baseURL).href);
    await expect(page.getByRole('heading',{name:'Research dashboard'})).toBeVisible();
    await expect(page.getByRole('table')).toHaveCount(2);
    await expect(page.getByRole('link', {name:'View GitHub repository'})).toBeVisible();
    await page.goto(new URL('',baseURL).href);
    await expect(page.getByRole('img', {name:'Signals become engineering solutions'})).toBeVisible();
    await expect(page.getByRole('heading', {name:'Security Operations', exact:true})).toBeVisible();
    await page.goto(new URL('projects/',baseURL).href);
    await expect(page.getByText('9 projects shown')).toBeVisible();
    await expect(page.getByRole('heading', {name:'4G/5G Network Monitoring'})).toBeVisible();
    await expect(page.locator('[data-filters]')).toHaveAttribute('inert', '');
  } finally { await context.close(); }
});
