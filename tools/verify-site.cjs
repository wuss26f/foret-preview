const {chromium,devices}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('fs'),http=require('http'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..'),dir=root+'/docs/multipage-review';fs.mkdirSync(dir,{recursive:true});
const data=JSON.parse(fs.readFileSync(root+'/site-data.json')),menu=JSON.parse(fs.readFileSync(root+'/menu-data.json'));
const server=http.createServer((req,res)=>{let url=decodeURIComponent(new URL(req.url,'http://local').pathname);if(url.startsWith('/foret-preview/'))url=url.slice('/foret-preview'.length);let f=path.join(root,url);try{if(fs.statSync(f).isDirectory()){if(!url.endsWith('/')){res.writeHead(301,{Location:req.url+'/'});return res.end()}f=path.join(f,'index.html')}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpeg':'image/jpeg','.jpg':'image/jpeg','.json':'application/json','.pdf':'application/pdf'})[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});
const routes=[['home','','home'],['breakfast','menu/breakfast/','menu'],['about','about/','about'],['gallery','gallery/','gallery'],['location','hours-location/','location'],['menu','menu/','menu'],...menu.filter(p=>p.slug!=='breakfast').map(p=>[p.slug,'menu/'+p.slug+'/','menu'])];
(async()=>{await new Promise(r=>server.listen(3004,'0.0.0.0',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',args:['--no-sandbox']});const report={};
for(const [device,opts]of [['desktop',{viewport:{width:1440,height:1000}}],['android',{...devices['Pixel 7'],deviceScaleFactor:1}]]){
 const page=await browser.newPage(opts),errors=[],bad=[],originalRequests=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)bad.push(r.url())});page.on('request',r=>{if(data.gallery.some(m=>new URL(m['data-full'],'http://127.0.0.1:3004/').pathname===new URL(r.url()).pathname))originalRequests.push(r.url())});
 for(const [label,route,active]of routes){
  await page.goto('http://127.0.0.1:3004/'+route,{waitUntil:'networkidle'});assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('body').getAttribute('data-page'),active);
  assert.equal(await page.locator('.desktop-nav [aria-current="page"]').count(),1);assert.equal(await page.locator('.desktop-nav [aria-current="page"]').textContent(),({home:'Home',menu:'Menu',about:'About',gallery:'Gallery',location:'Hours & Location'})[active]);
  if(active==='menu'){
   const expected=menu.find(c=>c.slug===(label==='menu'?'breakfast':label));assert.equal(await page.locator('h1').textContent(),expected.title);assert.equal(await page.locator('.menu-categories a').count(),7);assert.equal(await page.locator('.menu-categories [aria-current="page"]').textContent(),expected.title);
   const rendered=await page.locator('.menu-item').evaluateAll(es=>es.map(e=>({name:e.querySelector('h2').textContent,price:e.querySelector('.item-price').textContent,desc:e.querySelector('.item-description')?.textContent||'',diet:e.querySelector('.item-diet')?.textContent||''})));
   assert.deepEqual(rendered,expected.items.map(i=>({...i,price:i.price==='MKT'?'MKT':'$'+i.price})));for(const note of data.advisories)assert((await page.locator('.menu-advisories').textContent()).includes(note));
   if(expected.extra)assert.equal(await page.locator('.syrup-note').textContent(),expected.extra);
  }
  if(['home','breakfast','about','gallery','location'].includes(label)){
   await page.locator('img[src]').evaluateAll(es=>{es.forEach(e=>e.loading='eager');return Promise.all(es.map(e=>e.decode()))});await page.screenshot({path:dir+`/${device}-${label}-full.png`,fullPage:true});
   for(const width of [320,360,412,600,760,960,1280,1440,1920]){await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,device+' '+route+' '+width)}
   await page.setViewportSize(opts.viewport||devices['Pixel 7'].viewport);
  }
  await page.reload({waitUntil:'networkidle'});assert.equal(await page.locator('body').getAttribute('data-page'),active);
 }
 assert.deepEqual(originalRequests,[],'No originals before opening lightbox');
 // Main links actually navigate rather than scroll. Native mobile menu is usable with keyboard.
 await page.goto('http://127.0.0.1:3004/',{waitUntil:'networkidle'});
 for(const [label,route]of [['Menu','menu/'],['About','about/'],['Gallery','gallery/'],['Hours & Location','hours-location/'],['Home','']]){
  let nav=page.locator('.desktop-nav');if(device==='android'){await page.locator('.mobile-navigation summary').focus();await page.keyboard.press('Enter');assert(await page.locator('.mobile-navigation').evaluate(e=>e.open));nav=page.locator('.mobile-navigation nav')}
  await nav.getByRole('link',{name:label,exact:true}).click();await page.waitForURL('http://127.0.0.1:3004/'+route);assert.equal(new URL(page.url()).hash,'');
 }
 if(device==='android'){await page.locator('.mobile-navigation summary').click();await page.keyboard.press('Escape');assert(!(await page.locator('.mobile-navigation').evaluate(e=>e.open)));assert(await page.locator('.mobile-navigation summary').evaluate(e=>e===document.activeElement))}
 await page.goto('http://127.0.0.1:3004/gallery/',{waitUntil:'networkidle'});const tiles=page.locator('.gallery-photo');assert.equal(await tiles.count(),6);
 for(let i=0;i<6;i++){
  const tile=tiles.nth(i);if(device==='android')await tile.tap();else await tile.click();const dialog=page.locator('.photo-dialog'),image=dialog.locator('img');await image.evaluate(e=>e.decode());assert((await image.getAttribute('src')).endsWith(data.gallery[i]['data-full']));assert.equal(await image.evaluate(e=>getComputedStyle(e).objectFit),'contain');assert.deepEqual(await image.evaluate(e=>[e.naturalWidth,e.naturalHeight]),[+data.gallery[i]['data-full-width'],+data.gallery[i]['data-full-height']]);
  if(i===0){await page.keyboard.press('ArrowRight');await image.evaluate(e=>e.decode());assert.equal(await dialog.locator('.photo-count').textContent(),'2 / 6');await page.keyboard.press('ArrowLeft');await image.evaluate(e=>e.decode());assert.equal(await dialog.locator('.photo-count').textContent(),'1 / 6');await dialog.getByRole('button',{name:'Previous photograph',exact:true}).click();await image.evaluate(e=>e.decode());assert.equal(await dialog.locator('.photo-count').textContent(),'6 / 6');await dialog.getByRole('button',{name:'Next photograph',exact:true}).click();await image.evaluate(e=>e.decode());assert.equal(await dialog.locator('.photo-count').textContent(),'1 / 6');await page.screenshot({path:dir+`/${device}-lightbox.png`})}
  if(i%3===0)await dialog.getByRole('button',{name:'Close photo',exact:true}).click();else if(i%3===1)await page.keyboard.press('Escape');else if(device==='android')await page.touchscreen.tap(2,2);else await page.mouse.click(2,2);
  await page.waitForFunction(()=>!document.querySelector('.photo-dialog').open && document.body.style.overflow==='');assert.equal(await page.evaluate(()=>document.body.style.overflow),'');assert(await tile.evaluate(e=>e===document.activeElement));
 }
 // Relative URLs must remain beneath the GitHub Pages repository prefix on every direct page.
 for(const [label,route,active]of routes){await page.goto('http://127.0.0.1:3004/foret-preview/'+route,{waitUntil:'networkidle'});assert.equal(await page.locator('body').getAttribute('data-page'),active);const local=await page.evaluate(()=>[...document.querySelectorAll('a[href],script[src],link[href],img[src]')].map(e=>e.href||e.src).filter(u=>u&&new URL(u).origin===location.origin));assert(local.every(u=>new URL(u).pathname.startsWith('/foret-preview/')));}
 for(const [hash,target]of [['menu','menu/'],['story','about/'],['gallery','gallery/'],['visit','hours-location/']]){await page.goto('http://127.0.0.1:3004/foret-preview/index.html#'+hash,{waitUntil:'networkidle'});await page.waitForURL('http://127.0.0.1:3004/foret-preview/'+target)}
 assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);report[device]={directPages:routes.length,refreshedPages:routes.length,subpathPages:routes.length,menuItems:58,breakfastItems:14,coffeeItems:11,galleryPhotos:6,keyboardGallery:true,mobileNavigation:true,legacyBookmarks:4,errors,bad};console.log(device+': 12 direct/refreshed/subpath routes, 58 exact menu items, main/category links, 6 full lightboxes + arrows, legacy bookmarks, mobile menu, no errors or overflow passed');await page.close();
}
const nojs=await browser.newPage({...devices['Pixel 7'],javaScriptEnabled:false});await nojs.goto('http://127.0.0.1:3004/foret-preview/menu/coffee/');assert.equal(await nojs.locator('.menu-item').count(),11);await nojs.locator('.mobile-navigation summary').click();await nojs.locator('.mobile-navigation nav').getByRole('link',{name:'About',exact:true}).click();await nojs.waitForURL('**/foret-preview/about/');await nojs.close();report.noJavaScript={menuContent:true,nativeMobileNavigation:true};fs.writeFileSync(dir+'/verification.json',JSON.stringify(report,null,2));await browser.close();server.close();
})().catch(e=>{console.error(e);process.exit(1)});
