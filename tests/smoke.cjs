const {chromium}=require("playwright"), fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),assert=require('assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined),headless:true});
 const pub=!!process.env.PUBLIC_TEST,ct=await b.newContext({viewport:{width:1440,height:960},acceptDownloads:true,permissions:['clipboard-read','clipboard-write']});
 if(!pub)await ct.setOffline(true);
 if(process.env.NO_EXTERNAL)await ct.route('https://**/*',r=>r.abort());
 if(process.env.EN)await ct.addInitScript(()=>localStorage.setItem('atlas.lang','en'));
 const p=await ct.newPage();p.setDefaultTimeout(45000);let errors=[],network=0;
 p.on('pageerror',e=>{console.log('BUG',e.message);errors.push(e.message)});
 p.on('request',r=>{if(!pub&&r.url().startsWith('http'))network++});
 const url=process.argv[2]||pathToFileURL(path.resolve('index.html')).href;
 const click=sel=>p.locator(sel).first().click(),act=k=>click('[data-act="'+k+'"]'),tab=k=>click('#nav [data-val="'+k+'"]'),kind=k=>click('#kinds [data-val="'+k+'"]'),wait=s=>p.waitForSelector(s),ev=x=>p.evaluate(x),txt=s=>p.locator(s).first().innerText(),key=k=>p.keyboard.press(k);
 const shot=async s=>{await p.waitForTimeout(300);await p.screenshot({path:s+'.jpg',quality:91})};
 await p.goto(url,{waitUntil:'domcontentloaded'});await wait('.thumb');assert.equal(await ev(()=>A.home.filter(p=>p.parallel).length),await ev(()=>C.ideas.curated));console.log('title',await p.title());
 console.log('first paint',await txt('#intro'));await click('.thumb');await wait('#modal[open]');await click('#modal [data-act="zoom"]');await act('enlarge');await key('Escape');await key('ArrowRight');await key('Escape');
 await act('compare');await p.locator('#results [data-act="compare"]').nth(1).click();await act('doCompare');await wait('.compare');await act('trayAI');assert.ok((await p.locator('#prompt').inputValue()).includes('[2]'));await key('Escape');await act('clearTray');
 await click('#results [data-act="save"]');
 await click('#results [data-act="project-add"]');await p.fill('#pName','多模态推理分割 · v1');await p.fill('#pDesc','验证视觉证据能否改善指代');await click('#boardForm button[type=submit]');await p.fill('#pMemo','左侧放失败样例，右侧放干预结果。');await act('project-commit');
 await tab('writing');await click('#results [data-act="project-add"]');await p.fill('#pMemo','摘要只讲可验证的贡献。');await act('project-commit-open');await wait('.boardCard');
 assert.equal(await p.locator('.boardCard').count(),2);if(process.env.SHOTS)await shot(pub?'project-web':'project');await act('project-ai');assert.ok((await p.locator('#prompt').inputValue()).includes('干预结果'));await key('Escape');
 await act('project-export');let file=p.waitForEvent('download');await act('project-json');const backup=JSON.parse(fs.readFileSync(await (await file).path(),'utf8'));assert.equal(backup.items.length,2);await key('Escape');
 await act('project-share');await act('project-link');const share=await ev(()=>navigator.clipboard.readText());console.log('share length',share.length);
 assert.ok(share.startsWith(url.startsWith('http')?'http':'VZ1.'));
 await key('Escape');await act('project-import');await p.fill('#shareRaw',share);await act('project-paste');await act('project-accept');assert.equal(await ev(()=>boards.length),2);
 assert.ok(await ev(()=>currentBoard().items.every(i=>!i.memo)));
 await act('project-remove');await act('project-remove-yes');assert.equal(await ev(()=>currentBoard().items.length),1);
 await p.reload({waitUntil:'domcontentloaded'});await wait('.boardCard');assert.equal(await ev(()=>boards[1].items.length),2);
 await tab('saved');await wait('.card');await act('export');await key('Escape');
 await tab('gallery');await kind('plot');await p.selectOption('[data-filter="sub"]','scatter');console.log('scatter',await txt('#qty'));assert.ok(await ev(()=>hits.length>0&&hits.every(x=>x.a.plot==='scatter')));
 for(let k of ['fig1','fig2','main','ablation','visual','cover']){await kind(k);assert.ok(await p.evaluate(k=>hits.length>0&&hits.every(x=>x.a.b.includes(k)),k))}
 await tab('papers');await wait('.paper');let total=await ev(()=>catalog.length);console.log('full',total);assert.equal(total,await ev(()=>C.index));
 for(let q of ['推理分割','ICME','MM','NIPS','latent reasoning -video']){await p.fill('#q',q);await key('Enter');await p.waitForTimeout(300);console.log(q,await txt('#qty'));assert.ok(await ev(()=>hits.length>0))}
 await act('reset');await act('all27');assert.equal(await ev(()=>hits.length),await ev(()=>A.review.coverage.papers));await p.selectOption('[data-filter=status]','Accept');assert.equal(await ev(()=>hits.length),await ev(()=>A.review.counts.Accept));
 await click('.paper');await click('#modal details:has(#abs) summary');await p.waitForFunction(()=>document.querySelector('#abs')?.textContent.length>100);await key('Escape');await tab('gallery');await p.setViewportSize({width:390,height:844});await act('filters');await p.selectOption('#filterDrawer select[data-filter="venue"]','ICLR');await act('applyFilters');assert.ok(await ev(()=>hits.every(x=>x.p.v==='ICLR')));
 await tab('projects');await act('project-example');await wait('.sampleList');
 assert.equal(await ev(()=>boards.length),2);assert.equal(await ev(()=>sharedBoard.items.length),11);
 await act('project-accept');await wait('.boardCard');assert.equal(await ev(()=>currentBoard().items.length),11);
 assert.ok(await ev(()=>currentBoard().items.every(i=>getPair(i.ref)&&(!i.ref.includes('~')||getPair(i.ref).a))));
 assert.ok(await ev(()=>document.documentElement.scrollWidth<=390));
 await p.setViewportSize({width:1480,height:1020});await p.waitForTimeout(1000);
 if(process.env.SHOTS)await shot(process.env.EN?'example-en':'example');
 console.log('width',await ev(()=>document.documentElement.scrollWidth),'errors',errors,'network',network);assert.equal(network,0);assert.equal(errors.length,0);
 console.log('PASS');await b.close();
})().catch(e=>{console.error(e);process.exit(1)})
