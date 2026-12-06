// Focused post-approval check of the prepared Season 5 payload. Downloaded
// game rules execute only in a browser sandbox, with a disposable memory save
// and all nonlocal requests blocked. Never open an installed player's save.
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {mkdir,readFile,stat,writeFile} from "node:fs/promises";
import path from "node:path";
import {chromium} from "playwright-core";
import {MIME} from "../desktop/protocol.mjs";

const root=path.resolve("build/standard-game"),out="evidence/upstream-0.11.7/verification";
const inventory=JSON.parse(await readFile(path.join(root,"asset-manifest.json"),"utf8"));
const metadata=JSON.parse(await readFile(path.join(root,"offline-build.json"),"utf8"));
assert.equal(metadata.upstream.build,"mxa75nlj","Review this check for the next upstream build.");
await mkdir(out,{recursive:true});
const report={gameDigest:inventory.gameDigest,appVersion:metadata.appVersion,upstream:metadata.upstream,
  storage:"Synthetic in-memory native bridge only",checks:[],errors:[],missing:[],external:[],status:"running"};
const server=createServer(async(req,res)=>{
  try{
    const name=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    const file=path.resolve(root,"."+(name==="/"?"/index.html":name));
    if(!file.startsWith(root+path.sep)||!(await stat(file)).isFile())throw Error("Not bundled.");
    res.writeHead(200,{"Content-Type":MIME[path.extname(file)]??"application/octet-stream"});
    res.end(await readFile(file));
  }catch{res.writeHead(404);res.end();}
});
let browser,page;
try{
  await new Promise((resolve,reject)=>{server.once("error",reject);server.listen(0,"127.0.0.1",resolve);});
  const origin=`http://127.0.0.1:${server.address().port}`;
  browser=await chromium.launch({headless:true,
    ...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),
    args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
  const context=await browser.newContext({viewport:{width:1280,height:800},isMobile:true,hasTouch:true,reducedMotion:"reduce",
    deviceScaleFactor:1,userAgent:"Mozilla/5.0 (Linux; Android 13; Tablet) AppleWebKit/537.36 Chrome/108.0.0.0 Safari/537.36"});
  await context.route("**/*",route=>{
    const url=route.request().url();
    if(url.startsWith(origin+"/")||/^(?:data:|blob:)/.test(url))return route.continue();
    report.external.push(url);return route.abort();
  });
  await context.addInitScript(()=>{
    let disk=null,fail=false;
    window.__season5Disk=()=>structuredClone(disk);
    window.__season5FailSave=value=>{fail=value;};
    window.PokeBonkStandardAndroid=Object.freeze({
      loadState:()=>JSON.stringify({ok:true,value:disk}),
      saveState:text=>{
        if(fail)return '{"ok":false,"error":"Synthetic interrupted native write"}';
        disk=JSON.parse(text);return '{"ok":true,"value":true}';
      },
    });
    addEventListener("DOMContentLoaded",()=>{document.documentElement.dataset.standardPlatform="android";},{once:true});
  });
  page=await context.newPage();
  page.on("pageerror",error=>report.errors.push(error.message));
  page.on("response",response=>{if(response.status()>=400)report.missing.push(response.url());});
  page.on("console",message=>{
    if(message.type()==="error"&&message.text().includes("[pokebonk]"))report.errors.push(message.text());
  });
  await page.goto(origin+"/index.html?lang=en");
  console.log("Checking fresh startup and regional starters.");
  await page.locator(".sp-go").waitFor({timeout:90000});
  // All three original regional gates must precede the homepage/intro.
  for(const [id,key]of [[4,"starter"],[155,"starterJ"],[252,"starterH"]]){
    assert.equal(await page.locator(".si-modal,.pb-guide").count(),0,"Onboarding must not cover starter selection.");
    const cards=await page.locator(".sp-show").evaluateAll(nodes=>nodes.map(node=>{
      const canvas=node.querySelector("canvas"),rect=node.getBoundingClientRect();
      return {height:rect.height,width:rect.width,canvasWidth:canvas?.width??0};
    }));
    assert.equal(cards.length,3);assert.ok(cards.every(card=>card.height>0&&card.width>0&&card.canvasWidth>0));
    assert.ok(Math.max(...cards.map(card=>card.height))-Math.min(...cards.map(card=>card.height))<2);
    await page.evaluate(async id=>{
      const app=window.PokeBonkNativeApp;
      app.halted=true;
      await app.backend.chooseStarter(app.meta.account,id);
      app.meta.adopt(await app.backend.loadProfile());
      Object.assign(app.meta.profile.settings,{quality:"low",pixel:.5,tips:false,master:0,music:0});
      app.applySettings();await app.meta.saveNow();app.toMenu();
    },id);
    assert.equal(await page.evaluate(key=>window.__season5Disk().state.profile[key],key),id);
    if(key!=="starterH")await page.locator(".sp-go").waitFor();
  }
  await page.locator(".offline-menu").waitFor();
  console.log("Checking guide, name setup and first-season notice.");
  await page.locator(".pb-guide .g-skip").waitFor({timeout:30000});
  assert.equal(await page.locator(".si-modal").count(),0);
  // Dismiss via the original keyboard/Android Back handler. The guide's
  // continuously animated demonstration is unrelated to this onboarding
  // ordering check; do not force-click through its animated hit area.
  await page.keyboard.press("Escape");
  await page.locator(".offline-name-setup").waitFor();
  assert.equal(await page.locator(".si-modal").count(),0);
  await page.getByLabel("Player name",{exact:true}).fill("Season 5 Test");
  await page.getByLabel("Player name",{exact:true}).press("Enter");
  await page.locator(".si-modal").waitFor({timeout:20000});
  assert.equal(await page.evaluate(()=>window.__season5Disk().state.onboarding.seasonIntro),undefined);
  report.checks.push("Original three-region starters; guide, name setup, then original Season 5 introduction.");
  const intro=await page.evaluate(async()=>{
    const backend=window.PokeBonkNativeApp.backend;
    window.__season5FailSave(true);
    try{await backend.ackSeasonIntro(5);throw Error("Failed write unexpectedly succeeded.");}
    catch(error){if(!error.message.includes("interrupted"))throw error;}
    finally{window.__season5FailSave(false);}
    return {memory:backend.hasSeenSeasonIntro(5),disk:window.__season5Disk().state.onboarding.seasonIntro};
  });
  assert.deepEqual(intro,{memory:false,disk:undefined});
  await page.keyboard.press("Escape");
  await page.locator(".si-modal").waitFor({state:"detached"});
  assert.equal(await page.evaluate(()=>window.__season5Disk().state.onboarding.seasonIntro),5);
  await page.locator(".dl-modal").waitFor({timeout:20000});
  assert.equal(await page.locator(".dl-day").count(),7);
  await page.screenshot({path:`${out}/daily-calendar.png`});
  await page.keyboard.press("Escape");
  await page.locator(".dl-modal").waitFor({state:"detached"});
  report.checks.push("Season notice acknowledges on close only; an interrupted write preserves it; daily calendar follows.");
  console.log("Checking daily, Battle Pass, Nursery and archived Expedition progression.");

  // Exercise actual reviewed progression through the native backend. All
  // accelerated time and completed-run fixtures stay inside this browser.
  const features=await page.evaluate(async()=>{
    const app=window.PokeBonkNativeApp,b=app.backend,a=app.meta.account;
    const canonical=value=>Array.isArray(value)?value.map(canonical):
      value&&typeof value==="object"?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
    const checks=[],proof={},same=(x,y,label)=>{
      if(JSON.stringify(canonical(x))!==JSON.stringify(canonical(y)))throw Error(label);
    },ok=(value,label)=>{if(!value)throw Error(label);},
    rejects=async(fn,label)=>{
      let rejected=false;try{await fn();}catch{rejected=true;}ok(rejected,label);
    },disk=()=>window.__season5Disk().state;
    app.halted=true;
    const realNow=b.now,realDateNow=Date.now;
    let now=Math.floor(realNow()/86400000)*86400000+12*3600000;
    b.now=()=>now;
    // The original Nursery normalizer deliberately bounds timestamps against
    // Date.now(). Keep the synthetic wall clock and backend clock in sync.
    Date.now=()=>now;
    try{
      same(b.state.profile.league,[4,155,252],"Only the chosen starters may be unlocked.");
      const beforeDust=b.state.profile.stardust;
      const daily=await Promise.allSettled([b.claimLogin(a),b.claimLogin(a)]);
      same(daily.map(row=>row.status),["fulfilled","rejected"],"Daily reward must serialize duplicate claims.");
      ok(b.state.profile.stardust>beforeDust,"Daily reward must grant original Stardust.");
      ok(b.features.loginState(b.state.profile,now).claimed,"Today must be marked claimed.");
      const first=structuredClone(disk());
      now+=86400000;
      ok(b.features.loginState(b.state.profile,now).day===2,"Consecutive day should advance to day two.");
      window.__season5FailSave(true);
      await rejects(()=>b.claimLogin(a),"A failed daily commit must reject.");
      same(disk(),first,"A failed daily commit must preserve disk.");
      same(b.state,first,"A failed daily commit must roll back memory.");
      window.__season5FailSave(false);
      await b.claimLogin(a);
      const secondDust=b.state.profile.stardust;
      now-=86400000;
      await rejects(()=>b.claimLogin(a),"Clock rollback must not make an old daily reward claimable.");
      ok(b.state.profile.stardust===secondDust,"Rollback must not mint currency.");
      now+=4*86400000;
      const missed=b.features.loginState(b.state.profile,now);
      ok(missed.lost&&missed.day===1,"Missing days should reset the original calendar, not grant skipped rewards.");
      checks.push("Daily rewards: original earning, serialized duplicates, day rollover, interrupted writes and clock rollback.");
      const p0=structuredClone(b.state.profile.pass);
      await rejects(()=>b.claimPass(a,100),"An unearned level 100 must not be claimable.");
      const result=(ticket,extra={})=>({species:4,finalSpecies:4,mode:ticket.config.mode,biome:ticket.config.biome,
        tier:ticket.config.tier,stage:4,time:900,kills:900,damage:30000,level:18,victory:true,
        alphas:0,bosses:3,legendaries:1,reactions:0,evolutions:0,moves:["ember"],items:[],splits:[180,360,540],
        progress:{counters:{},research:{},seen:[4],league:[],shinies:[],classics:[],forms:[]},...extra});
      const ticket=await b.startRun(a,{species:4,mode:"standard",biome:"forest",tier:0});
      const info=await b.finishRun(a,ticket,result(ticket));
      ok(b.state.profile.pass.xp>(p0?.xp??0),"The outer upstream settlement must award Battle Pass XP.");
      const settled=structuredClone(disk());
      await b.finishRun(a,ticket,result(ticket));
      same(disk().profile.pass,settled.profile.pass,"Run retry cannot double Battle Pass XP.");
      await b.claimPass(a,1);
      ok(b.state.profile.pass.got.includes(1),"Earned original level one should be claimable.");
      const paid=structuredClone(disk());
      await rejects(()=>b.claimPass(a,1),"Duplicate pass claim must reject.");
      same(disk(),paid,"Duplicate pass claim must not alter rewards.");
      proof.pass={before:p0,after:structuredClone(b.state.profile.pass),runReward:info.pass};
      checks.push("Original Battle Pass settlement wrapper earns XP; level eligibility, duplicate rewards and settlement retries.");

      const dc=b.state.profile.daycare;
      ok(dc&&dc.g.length===2,"Original Nursery must initialize with two guest spaces.");
      await b.daycare(a,{op:"put",slot:0,m:4});
      const guest=structuredClone(b.state.profile.daycare.g[0]);
      const before=structuredClone(disk());
      await rejects(()=>b.daycare(a,{op:"put",slot:1,m:386}),"A locked Pokémon cannot be put in Day Care.");
      same(disk(),before,"Rejected Nursery action must preserve progression.");
      await b.daycare(a,{op:"plant",i:0,b:"aranja"});
      now+=2*3600000;
      await b.daycare(a,{op:"visit"});
      ok(b.state.profile.daycare.g[0].x>guest.x,"Elapsed offline time must produce original friendship XP.");
      ok(b.state.profile.daycare.plots[0].p>0,"Elapsed time must grow the planted berry.");
      const accrued=structuredClone(b.state.profile.daycare);
      window.__season5FailSave(true);
      await rejects(()=>b.daycare(a,{op:"collect",slot:0}),"A failed Nursery collection must reject.");
      same(b.state.profile.daycare,accrued,"Nursery collection must roll back on failed durable write.");
      window.__season5FailSave(false);
      await b.daycare(a,{op:"collect",slot:0});
      ok(b.state.profile.daycare.g[0].x<1,"Collection must transfer the original whole XP.");
      const collected=structuredClone(disk());
      const restarted=new b.constructor({...b,featureRules:b.features,now:()=>now});
      await restarted.restore();
      same(restarted.state.profile.daycare,collected.profile.daycare,"Nursery must survive a backend/process restart.");
      same(restarted.state.profile.pass,collected.profile.pass,"Battle Pass must survive restart.");
      ok(restarted.hasSeenSeasonIntro(5),"The season notice marker must survive restart.");
      ok(!new b.constructor({...b,featureRules:b.features,now:()=>now}).hasSeenSeasonIntro(5),
        "A separate profile/backend must not inherit a device-global notice marker.");
      proof.nursery={accrued:accrued.g[0].x,remaining:restarted.state.profile.daycare.g[0].x};
      checks.push("Nursery ownership, planting, elapsed-time progression, collection rollback and restart persistence.");

      await b.importSave(await restarted.exportSave());
      const backup=await b.exportSave(),future=structuredClone(backup);
      future.state.profile.pass.id="future-unreviewed-season";
      const preserved=structuredClone(disk());
      await rejects(()=>b.importSave(future),"A future Battle Pass must not be silently reset.");
      same(disk(),preserved,"An incompatible import must preserve the existing native save.");
      await b.importSave(backup);
      same(b.state.profile.daycare,backup.state.profile.daycare,"Export/import must preserve Nursery.");
      same(b.state.profile.pass,backup.state.profile.pass,"Export/import must preserve Battle Pass.");
      checks.push("Export/import of new progression; future-season saves refused without overwrite.");

      await b.expState();
      const event=b.modes.eventDefinitions.find(row=>row.id==="expedicion26");
      ok(event&&b.events().find(row=>row.id===event.id)?.live,"Archived Expedition must stay available.");
      const oldEvent=b.state.profile.events?.[event.id]?.pts??0;
      await rejects(()=>b.claimEventTrack(a,event.id,0),"Archived event rewards must be earned.");
      const raid=await b.startRun(a,{species:4,mode:"expedition",biome:"safari",tier:0});
      ok(raid.config.biome==="safari"&&raid.expeditionPolicy==="local-expedition-v1","Event inclusion must preserve map selection and escrow.");
      const ending=result(raid,{stage:1,time:240,victory:false,bosses:0,legendaries:0,
        exp:{out:true,loot:[],gear:{},bag:[],pocket:null,q:{},crates:1,bosses:0,value:0}});
      const expected=Math.max(0,Math.round(event.pointsFor(ending)));
      await b.finishRun(a,raid,ending);
      ok(b.state.profile.events[event.id].pts===oldEvent+expected,"Archived Expedition must award original Seals exactly once.");
      ok(expected>0,"The extraction fixture must earn event progress.");
      const ended=structuredClone(disk());
      await b.finishRun(a,raid,ending);
      same(disk(),ended,"Expedition retry must not duplicate inventory, pass XP or event progress.");
      ok(!b.state.activeRun&&!b.state.profile.exp.raid,"Settled Expedition must release its escrow.");
      await b.claimEventTrack(a,event.id,0);
      await b.claimEventQuest(a,event.id,"out1");
      const claimed=structuredClone(disk());
      await rejects(()=>b.claimEventTrack(a,event.id,0),"An archived event pass reward must not be paid twice.");
      await rejects(()=>b.claimEventQuest(a,event.id,"out1"),"An archived event mission must not be paid twice.");
      same(disk(),claimed,"Duplicate archived-event claims must preserve the save.");
      proof.archive={seals:expected,events:b.events().map(row=>row.id)};
      checks.push("Three archived events; Expedition Safari escrow, original scoring, earned pass/mission claims and duplicate protection.");
      return {checks,proof};
    }finally{
      window.__season5FailSave(false);b.now=realNow;Date.now=realDateNow;
      app.meta.adopt(await b.loadProfile());
    }
  });
  report.checks.push(...features.checks);report.progression=features.proof;
  console.log("Checking actual bundled engine initialization and settlement.");
  // One real engine smoke run: initialize, warm assets, advance frames, settle
  // and durably clear its ticket. This is not physical-device acceptance.
  await page.evaluate(async()=>{
    const app=window.PokeBonkNativeApp;
    Object.assign(app.meta.profile.settings,{quality:"low",pixel:.5,tips:false});
    app.applySettings();await app.meta.saveNow();app.toMenu();
    const started=await app.startRun({species:4,mode:"standard",biome:"forest",tier:0,boosts:[]});
    if(!started||!app.run)throw Error("The actual engine did not start.");
    app.halted=false;
  });
  await page.waitForFunction(()=>window.PokeBonkNativeApp?.run?.state==="play"&&
    window.PokeBonkNativeApp.run.time>.25,undefined,{timeout:60000});
  report.engine=await page.evaluate(async()=>{
    const app=window.PokeBonkNativeApp,run=app.run;
    app.halted=true;
    const proof={mode:run.mode,time:run.time,ticket:app.meta.ticket.id};
    await run.finish(false);await app.backend.queue;
    proof.settled=!!window.__season5Disk().state.finished[proof.ticket];
    proof.active=window.__season5Disk().state.activeRun;
    return proof;
  });
  assert.equal(report.engine.settled,true);assert.equal(report.engine.active,null);
  report.checks.push("Actual bundled engine: initialization, asset warming, simulation frames and durable result settlement.");
  report.blocked=await page.evaluate(()=>window.PokeBonkOfflineNetwork.blocked);
  assert.deepEqual(report.blocked,[]);assert.deepEqual(report.errors,[]);
  assert.deepEqual(report.external,[]);assert.deepEqual(report.missing,[]);
  report.status="passed";
  console.log(JSON.stringify(report,null,2));
}catch(error){
  report.status="failed";report.failure=error.stack;
  if(page&&!page.isClosed()){
    report.page=await page.evaluate(()=>{
      const app=window.PokeBonkNativeApp;
      return {body:document.body.innerText.slice(-12000),html:document.documentElement.outerHTML.slice(-15000),
        screen:app?.screen?.className,starting:app?.starting,profile:app?.backend?.state?.profile,
        blocked:window.PokeBonkOfflineNetwork?.blocked,
        resources:performance.getEntriesByType("resource").length};
    }).catch(()=>({unavailable:true}));
    await page.screenshot({path:`${out}/failure.png`}).catch(()=>{});
  }
  console.error(error);process.exitCode=1;
}finally{
  report.observedAt=new Date().toISOString();
  await writeFile(`${out}/season5-checks.json`,JSON.stringify(report,null,2)+"\n");
  await browser?.close();
  if(server.listening)await new Promise(resolve=>server.close(resolve));
}
