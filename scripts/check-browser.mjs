import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
const base=process.env.BASE_URL || 'http://localhost:3000';
try {
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);
  assert.equal(await page.locator('.program-card').count(),8);
  await page.getByRole('button',{name:'Coding',exact:true}).click();
  assert.equal(await page.locator('.program-card').count(),2);
  await page.locator('.program-card').filter({has:page.getByRole('heading',{name:'Coding',exact:true})}).getByRole('button',{name:'Regjistrohu'}).click();
  assert.equal(await page.locator('select[name=program]').inputValue(),'coding');
  await page.locator('[name=parent_name]').fill('Test Parent');
  await page.locator('[name=phone]').fill('+383 44 000 000');
  await page.locator('[name=child_name]').fill('Test Child');
  await page.locator('[name=child_age]').selectOption('12');
  await page.locator('[name=coding_track]').selectOption('Scratch');
  await page.locator('[name=schedule]').selectOption('Pasdite');
  await page.locator('[name=school]').selectOption('Tjetër');
  await page.locator('[name=school_other]').fill('Test School');
  await page.locator('[name=consent]').check();
  // Mock the API: never submit test data into a real sheet.
  let payload;await page.route('**/api/registrations',async route=>{payload=route.request().postDataJSON();await route.fulfill({status:502,contentType:'application/json',body:JSON.stringify({error:'unavailable'})});});
  await page.getByRole('button',{name:'Dërgo regjistrimin'}).click();await page.getByRole('alert').waitFor();
  assert.equal(await page.locator('[name=child_name]').inputValue(),'Test Child');
  await page.unroute('**/api/registrations');await page.route('**/api/registrations',async route=>{payload=route.request().postDataJSON();await route.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});});
  await page.getByRole('button',{name:'Dërgo regjistrimin'}).click();await page.locator('.message.success').waitFor();
  assert.equal(payload.program,'coding');assert.equal(payload.coding_track,'Scratch');assert.equal(payload.school_other,'Test School');assert.equal(await page.locator('[name=parent_name]').inputValue(),'');
  await page.setViewportSize({width:375,height:812});await page.reload();
  await page.getByRole('button',{name:'Hap menunë'}).click();await page.locator('#navigation').getByRole('link',{name:'Programet'}).click();
  assert.equal(await page.getByRole('button',{name:'Hap menunë'}).getAttribute('aria-expanded'),'false');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
  assert.deepEqual(errors,[]);console.log('Browser checks passed (mock API, no sheet writes).');
} finally {await browser.close();}
