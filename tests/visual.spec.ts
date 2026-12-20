import { mkdir } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const widths = [1440, 1024, 390];
const views = [
  ['','home',''],
  ['experience/','experience',''],
  ['','selected-work','#projects'],
  ['projects/','project-explorer',''],
  ['projects/alertgraph/','alertgraph',''],
  ['projects/hadoop-kerberos-security/','hadoop',''],
  ['experience/caeea/','caeea',''],
  ['credentials/','credentials',''],
  ['about/','about-resume',''],
];

for (const width of widths) test('capture ' + width + 'px @visual', async ({ page }) => {
  test.setTimeout(90_000);
  const folder = 'artifacts/screenshots/' + width;
  await mkdir(folder,{recursive:true});
  await page.setViewportSize({width,height:width === 390 ? 844 : 1000});
  for (const [route, name, element] of views) {
    await page.goto('./'+route);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    if (element) await page.locator(element).screenshot({path:folder+'/'+name+'.png', animations:'disabled'});
    else await page.screenshot({path:folder+'/'+name+'.png', fullPage:true, animations:'disabled'});
  }
  await page.goto('./projects/hadoop-kerberos-security/');
  await page.getByRole('link', {name:'Podman deployment'}).click();
  await page.locator('#hadoop-5 figure').screenshot({path:folder+'/hadoop-podman.png', animations:'disabled'});
  await page.goto('./');
  const circuit = page.locator('[data-circuit]');
  await expect(circuit).toHaveAttribute('data-animated','');
  const phase = async (milliseconds: number, label: string) => {
    await circuit.locator('.pulse').evaluateAll((paths, at) => {
      for (const path of paths) for (const animation of path.getAnimations()) {
        animation.pause();
        animation.currentTime = at;
      }
    }, milliseconds);
    await circuit.screenshot({path:folder+'/circuit-'+label+'.png'});
  };
  await phase(520,'early');
  await phase(1920,'late');
});
