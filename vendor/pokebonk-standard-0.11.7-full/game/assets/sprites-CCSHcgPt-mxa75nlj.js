import{d as e,s as t}from"./i18n-C_hDcNRX-mxa75nlj.js";import{a as n,r,u as i}from"./gfx-BcJxZ6m--mxa75nlj.js";import{o as a,t as o}from"./defineProperty-irFvtVQN-mxa75nlj.js";import{a as s,n as c,t as l}from"./typenames-0eoa4Hy--mxa75nlj.js";import{i as u}from"./integrity-Zv0GZaq4-mxa75nlj.js";import{a as d,n as f}from"./mythic-RqgLwh_V-mxa75nlj.js";import{a as p,r as m}from"./assets-qp1e-B60-mxa75nlj.js";import{A as h,C as g,Dt as _,Et as v,G as ee,P as y,R as b,St as x,U as S,X as C,Z as te,_t as ne,b as re,dt as w,h as T,ht as ie,m as ae,st as oe,tt as E,ut as se,vt as ce,x as le,z as ue}from"./three-BqLHmvtv.js";async function de(t,n){let r;for(let e=0;e<6;e++){e&&(n?.(e),await new Promise(t=>setTimeout(t,[1e3,2e3,4e3,8e3,15e3][e-1])));let i=new AbortController,a=setTimeout(()=>i.abort(),4e4);try{let n=await fetch(p(`${t}.json`)+(e?`&r=${e}`:``),{signal:i.signal});if(!n.ok)throw Error(`HTTP ${n.status}`);return await n.json()}catch(e){r=e}finally{clearTimeout(a)}}throw console.warn(r),Error(e(`No se pudo cargar {name}.json`,{name:t}))}var fe={normal:13157544,fighting:14701114,flying:11060479,poison:11886816,ground:14727264,rock:12559962,bug:11061298,ghost:8022744,steel:12110040,fire:16742954,water:3842303,grass:5952074,electric:16767018,psychic:16734880,ice:9367807,dragon:8018687,dark:6967368,fairy:16752864},pe=new class{constructor(){o(this,`pokemon`,[]),o(this,`byId`,new Map),o(this,`moves`,new Map),o(this,`movesByKey`,new Map),o(this,`learnsets`,{}),o(this,`abilities`,{}),o(this,`types`,void 0),o(this,`items`,{}),o(this,`sprites`,{}),o(this,`formSprites`,{ids:{},sheets:{},portraits:[]}),o(this,`typeIndex`,new Map),o(this,`evolutions`,new Map),o(this,`johtoEvolutions`,new Map),o(this,`all`,[])}async load(e,n){let r=[[`pokemon`,e=>this.all=e],[`moves`,e=>{for(let t of e)this.moves.set(t.id,t),this.movesByKey.set(t.key,t)}],[`learnsets`,e=>this.learnsets=e],[`abilities`,e=>this.abilities=e],[`types`,e=>this.types=e],[`items`,e=>this.items=e],[`sprites`,e=>this.sprites=e],[`formsprites`,e=>this.formSprites=e]],i=0;await Promise.all(r.map(async([t,a])=>{a(await de(t,n)),e?.(++i/r.length)}));for(let[e,t]of Object.entries(this.formSprites.sheets??{}))this.sprites[e]=t;t()!==`es`&&await this.localize();for(let e of this.all)this.byId.set(e.id,e);this.pokemon=this.all.filter(e=>a(e.id));for(let e of this.pokemon)if(e.evoFrom!=null&&a(e.evoFrom)&&s.has(e.id)){let t=this.johtoEvolutions.get(e.evoFrom);t||this.johtoEvolutions.set(e.evoFrom,t=[]),t.push(e)}else if(e.evoFrom!=null&&a(e.evoFrom)){let t=this.evolutions.get(e.evoFrom);t||this.evolutions.set(e.evoFrom,t=[]),t.push(e)}this.types?.types.forEach((e,t)=>this.typeIndex.set(e,t))}async localize(){let e;try{e=await de(`i18n/${t()}`)}catch(e){return console.warn(e)}for(let t of this.all)e.pokemon[t.id]&&(t.name=e.pokemon[t.id]),e.flavor?.[t.id]&&(t.flavor=e.flavor[t.id]);for(let t of this.moves.values())e.moves[t.id]&&(t.name=e.moves[t.id]);for(let[t,n]of Object.entries(this.abilities)){let r=e.abilities[t];r?.name&&(n.name=r.name,n.desc=r.desc||n.desc)}for(let[t,n]of Object.entries(this.items)){let r=e.items[t];r?.name&&(n.name=r.name,n.desc=r.desc||n.desc)}for(let t of Object.keys(l))e.types[t]&&(l[t]=e.types[t]);if(this.types)for(let t of Object.keys(this.types.names))e.types[t]&&(this.types.names[t]=e.types[t])}get(e){return this.byId.get(e)}effectiveness(e,t,n=!1){if(!this.types)return 1;let r=this.typeIndex.get(e);if(r==null)return 1;let i=1;for(let e of t){let t=this.typeIndex.get(e);if(t==null)continue;let a=this.types.chart[r][t];i*=n?a>=2?.8:a<=.5?1.35:1:a>=2?1.35:a===0?.5:a<=.5?.8:1}return Math.max(.4,Math.min(1.8,i))}evolutionsOf(e){return this.evolutions.get(e)??[]}runEvolutionsOf(e){let t=this.evolutionsOf(e);return t.some(e=>e.evoTrigger===`shed`)?t.filter(e=>e.evoTrigger!==`shed`):t}finalForms(e){let t=this.runEvolutionsOf(e);return t.length?t.flatMap(e=>this.finalForms(e.id)):[this.get(e)]}lineStats(e){let t=this.finalForms(e);if(t.length===1)return t[0].stats;let n=e=>t.reduce((t,n)=>t+n.stats[e],0)/t.length;return{hp:n(`hp`),atk:n(`atk`),def:n(`def`),spa:n(`spa`),spd:n(`spd`),spe:n(`spe`)}}runEvolution(e,t){let n=this.runEvolutionsOf(e);if(!n.length)return null;let r=t??(n.length>1?n[Math.random()*n.length|0]:n[0]),i=this.get(e),a=r.evoLevel??(i.evoStage===0?20:34);return this.runEvolutionsOf(r.id).length?{to:r,level:Math.max(16,Math.min(30,Math.round(8+a)))}:{to:r,level:Math.max(36,Math.min(50,Math.round(22+a*.6)))}}hasSprite(e){let t=this.sprites[e];return!!(t&&(t.anims||t.fallback))}hasAnimated(e){return!!this.sprites[e]?.anims}learnset(e){return this.learnsets[e]??[]}root(e){let t=this.get(e);for(;t.evoFrom!=null&&this.byId.has(t.evoFrom)&&a(t.evoFrom)&&!c.has(t.evoFrom);)t=this.get(t.evoFrom);return t}$nyi320(e){return e==null?``:this.abilities[e]?.name??``}},me=new Set([`reroll`,`skip`,`banish`]),he=new Set([`KeyR`,`KeyS`,`KeyB`]),ge=(e,t)=>me.has(e)===me.has(t),_e={up:`KeyW`,down:`KeyS`,left:`KeyA`,right:`KeyD`,jump:`Space`,dash:`ShiftLeft`,interact:`KeyE`,ult:`KeyR`,form:`KeyF`,incense:`KeyC`,fuse:`KeyX`,lock:`Mouse2`,aim:`KeyQ`,autorun:`KeyT`,map:`KeyM`,autoult:`KeyY`,cleanfx:`KeyH`,pause:`KeyP`,reroll:`KeyF`,skip:`KeyX`,banish:`KeyZ`,bag:`KeyI`,release:`KeyG`,swap:`KeyV`,holdlv:`KeyK`,levels:`KeyL`,sortbag:`KeyO`},D=`up.down.left.right.jump.dash.interact.ult.form.incense.fuse.lock.aim.autorun.map.autoult.cleanfx.pause.bag.release.swap.holdlv.levels.sortbag.reroll.skip.banish`.split(`.`),ve={jump:0,dash:1,interact:2,ult:3,form:6,incense:10,lock:5,aim:4,map:11,bag:14,release:15,confirm:0,back:1,reroll:2,skip:3,banish:5},ye=[`jump`,`dash`,`interact`,`ult`,`form`,`incense`,`lock`,`aim`,`map`,`bag`,`release`,`confirm`,`back`,`reroll`,`skip`,`banish`],be=new Set([9,12,13]),xe=(e,t)=>!be.has(t)&&(t!==14&&t!==15||![`confirm`,`back`,`reroll`,`skip`,`banish`,`interact`].includes(e)),Se=new Set([`Escape`,`Enter`,`NumpadEnter`,`Tab`,`Digit1`,`Digit2`,`Digit3`,`Digit4`]),O={},k={},Ce=[];function we(e){Ce.push(e)}function Te(e,t){let n=JSON.stringify([O,k]);O={},k={};for(let t of D){let n=e?.[t];typeof n==`string`&&n&&n!==_e[t]&&n.length<24&&(O[t]=n)}for(let e of D){if(!me.has(e))continue;let t=O[e];t&&(he.has(t)||D.some(n=>n!==e&&me.has(n)&&!O[n]&&_e[n]===t))&&delete O[e]}for(let e of[`bag`,`release`,`fuse`,`form`,`swap`,`holdlv`,`levels`,`sortbag`]){if(O[e])continue;let t=D.find(t=>t!==e&&!me.has(t)&&O[t]===_e[e]);t&&(O[e]=_e[t])}for(let e of D){let t=O[e];t&&(Se.has(t)||t.startsWith(`Meta`))&&delete O[e]}for(let e of[!1,!0]){let t=new Set,n=!1;for(let r of D){if(me.has(r)!==e)continue;let i=O[r]??_e[r];t.has(i)&&(n=!0),t.add(i)}if(n)for(let t of D)me.has(t)===e&&delete O[t]}for(let e of ye){let n=t?.[e];Number.isInteger(n)&&n>=0&&n<17&&n!==ve[e]&&xe(e,n)&&(k[e]=n)}if(JSON.stringify([O,k])!==n)for(let e of Ce)e()}function Ee(){return{keys:Object.keys(O).length?{...O}:void 0,pad:Object.keys(k).length?{...k}:void 0}}var De=e=>O[e]??_e[e],A=e=>k[e]??ve[e];function Oe(e,t){let n=De(e),r=D.find(n=>n!==e&&ge(n,e)&&De(n)===t);r&&(O[r]=n),O[e]=t;for(let e of D)O[e]===_e[e]&&delete O[e];for(let e of Ce)e();return!0}function ke(e,t){let n=A(e),r=e=>e===`confirm`||e===`back`?1:me.has(e)?2:0,i=ye.find(n=>n!==e&&A(n)===t&&r(n)===r(e));i&&(k[i]=n),k[e]=t;for(let e of ye)k[e]===ve[e]&&delete k[e];for(let e of Ce)e()}function Ae(t){if(t===`Mouse1`)return e(`Rueda`);if(t===`Mouse2`)return e(`Clic der.`);if(t===`Mouse3`)return e(`Ratón 4`);if(t===`Mouse4`)return e(`Ratón 5`);if(t===`Space`)return e(`Espacio`);if(t===`Enter`||t===`NumpadEnter`)return e(`Intro`);let n=/^Key([A-Z])$/.exec(t);return n||(n=/^Digit(\d)$/.exec(t),n)?n[1]:(n=/^Numpad(\d)$/.exec(t),n?`Num `+n[1]:{ShiftLeft:`Shift`,ShiftRight:`Shift`,ControlLeft:`Ctrl`,ControlRight:`Ctrl`,AltLeft:`Alt`,AltRight:`Alt Gr`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Backquote:"`",Minus:`-`,Equal:`=`,BracketLeft:`[`,BracketRight:`]`,Semicolon:`;`,Quote:`'`,Backslash:`\\`,Comma:`,`,Period:`.`,Slash:`/`,CapsLock:`Caps`,Backspace:`Backspace`,Insert:`Ins`,Delete:`Del`,PageUp:`PgUp`,PageDown:`PgDn`}[t]??t)}var je=e=>Ae(De(e)),Me=[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`Select`,`Start`,`L3`,`R3`,`↑`,`↓`,`←`,`→`,`Home`],Ne=[`Cross`,`Circle`,`Square`,`Triangle`,`L1`,`R1`,`L2`,`R2`,`Create`,`Options`,`L3`,`R3`,`↑`,`↓`,`←`,`→`,`PS`],Pe=[`B`,`A`,`Y`,`X`,`L`,`R`,`ZL`,`ZR`,`−`,`+`,`L3`,`R3`,`↑`,`↓`,`←`,`→`,`Home`],Fe=`xb`;function Ie(e){Fe=e}var j=e=>(Fe===`ps`?Ne[e]:Fe===`ns`?Pe[e]:Me[e])??String(e),M=e=>j(A(e));function Le(e,t,n){return t===n?e:e.replace(RegExp(`(^|[^\\p{L}\\p{N}])${t.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}(?![\\p{L}\\p{N}])`,`u`),`$1${n}`)}var Re=4,ze=5,Be=6,Ve=7,He=8,Ue=9,N=12,P=13,F=14,I=15,We={jump:`Space`,dash:`ShiftLeft`,interact:`KeyE`,ult:`KeyR`,form:`KeyF`,incense:`KeyC`,aim:`KeyQ`,map:`KeyM`,bag:`KeyI`,release:`KeyG`},Ge=new Map;function Ke(){let e=new Map([[Be,`dash`],[Ve,`ult`]]);for(let t of[`jump`,`dash`,`interact`,`ult`,`form`,`incense`,`lock`,`aim`,`map`,`bag`,`release`])e.set(A(t),t);let t=A(`confirm`);t!==A(`jump`)&&!e.has(t)&&!be.has(t)&&e.set(t,`interact`),Ge=e}Ke(),we(Ke);var qe=.15,Je=.19;function Ye(e){qe=Math.max(.05,Math.min(.4,Number.isFinite(e)?e:.15)),Je=Math.min(.5,qe+.04)}var Xe=.6,Ze=2.8,Qe=.38,$e=.13,et=.6,L=!1,tt=new Set,nt=!0;function rt(e){nt=e}var it=!1;function at(e){it=e}var ot=null,st=!1;function ct(){st||(st=!0,dispatchEvent(new CustomEvent(`pb-pad-first`)))}var lt=-1e9,ut=0;function dt(e,t=120){if(!nt||!L||document.hidden)return;let n=performance.now();if(n<ut||n-lt<450||e<.2)return;t=Math.min(t,350),lt=n,ut=n+t+60;let r=ot?.vibrationActuator;try{r?.playEffect?.(`dual-rumble`,{duration:t,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,e*.7)})?.catch(()=>{})}catch{}}function ft(e){return M(e===`E`?`interact`:`ult`)}var pt=[],mt=null;function ht(e){return pt.push(e),()=>{let t=pt.indexOf(e);t>=0&&pt.splice(t,1)}}function gt(e){if(e!==L){if(L=e,document.documentElement.classList.toggle(`pad`,e),e||document.documentElement.classList.remove(`pad-menu`),e||Qt(null),xt(),mt?.disconnect(),mt=null,e){let e=!1;mt=new MutationObserver(()=>{e||(e=!0,requestAnimationFrame(()=>{e=!1,xt()}))}),mt.observe(document.body,{childList:!0,subtree:!0})}for(let e of pt)e()}}var _t=null,vt=``;function yt(){let t=vn(),n=[[t.ok,e(`Elegir`)],[t.back,e(`Volver`)],[t.tabs,e(`Pestañas`)]],r=n.map(e=>e.join(`=`)).join(`|`);_t||(_t=document.createElement(`div`),_t.id=`pad-hint`,_t.setAttribute(`aria-hidden`,`true`),document.body.append(_t)),!(r===vt&&_t.isConnected)&&(vt=r,_t.replaceChildren(...n.map(([e,t])=>{let n=document.createElement(`span`),r=document.createElement(`i`);return r.textContent=e,n.append(r,t),n})))}function bt(t){for(let[e,n]of[[`interact`,`interact`],[`ult`,`ult`],[`dash`,`dash`],[`jump`,`jump`],[`aim`,`aim`],[`lock`,`lock`],[`map`,`map`],[`bag`,`bag`],[`release`,`release`]])if(t===je(e))return M(n);return t===`Esc`?M(`back`):t===`Enter`||t===`Intro`||t===e(`Intro`)?M(`confirm`):t===`V`?``:null}function xt(){for(let e of document.querySelectorAll(`kbd:not([data-nokbd])`))if(L){let t=e.dataset.k??e.textContent??``,n=(e.parentElement?.querySelector(`[role=tab]`)&&/^[QE]$/i.test(t.trim())?j(t.trim().toUpperCase()===`Q`?Re:ze):null)??bt(t.trim());if(n===null)continue;e.dataset.k===void 0&&(e.dataset.k=t),e.textContent!==n&&(e.textContent=n);let r=n?``:`none`;e.style.display!==r&&(e.style.display=r)}else e.dataset.k!==void 0&&(e.textContent=e.dataset.k,e.style.display=``,delete e.dataset.k)}var R=null,St=!1,Ct=0;function wt(e){return R=e,St=!1,Ct=0,()=>{R===e&&(R=null)}}var Tt={xi:0,xs:1,yi:1,ys:1},Et={xi:2,xs:1,yi:3,ys:1},Dt=`pb-rstick:`;function Ot(e){try{let t=JSON.parse(localStorage.getItem(Dt+e)||`null`);if(t&&Number.isInteger(t.xi)&&Number.isInteger(t.yi)&&t.xi>=0&&t.yi>=0&&t.xi<16&&t.yi<16&&t.xi!==t.yi&&(t.xs===1||t.xs===-1)&&(t.ys===1||t.ys===-1))return t}catch{}return null}function kt(e,t){try{t?localStorage.setItem(Dt+e,JSON.stringify(t)):localStorage.removeItem(Dt+e)}catch{}}var At=-1e9,jt=-1e9,Mt=700,Nt=e=>{e.isTrusted&&(At=performance.now())};addEventListener(`keydown`,Nt,!0),addEventListener(`wheel`,Nt,{capture:!0,passive:!0}),addEventListener(`pointerdown`,Nt,!0),addEventListener(`mousemove`,e=>{e.isTrusted&&Math.abs(e.movementX)+Math.abs(e.movementY)>2&&!It()&&(At=performance.now())},!0);var Pt=()=>/Steam ?Deck|SteamOS/i.test(navigator.userAgent),Ft=()=>Pt()||/28de|valve|steam deck/i.test(Wt);function It(){return Ft()&&performance.now()-jt<2e3}var Lt=!1;function Rt(){return Lt=!0,!!ot}var zt=null,Bt=!1;function Vt(e){return zt={phase:`right`,base:[],xi:-1,xs:1,t:0,armed:!1,cb:e},e(`right`),()=>{zt?.cb===e&&(zt=null)}}function Ht(){Wt&&kt(Wt,null),Bt=!0}function Ut(){return!!Wt&&!!Ot(Wt)}var Wt=``,Gt={move:null},Kt=class{constructor(e){o(this,`input`,void 0),o(this,`prev`,[]),o(this,`held`,new Set),o(this,`spare`,new Set),o(this,`navDir`,``),o(this,`navT`,0),o(this,`wasPlay`,!1),o(this,`lostT`,0),o(this,`active`,!1),o(this,`blocked`,new Set),o(this,`grace`,0),o(this,`seen`,``),o(this,`rest`,Array(16).fill(0)),o(this,`layout`,`std`),o(this,`rmap`,Et),o(this,`learned`,!1),o(this,`trigRest`,[0,0]),o(this,`dpadAx`,!1),o(this,`hat`,!1),o(this,`hi`,[!1,!1]),o(this,`win`,[{t:0,nx:9,xx:-9,ny:9,xy:-9,n:0},{t:0,nx:9,xx:-9,ny:9,xy:-9,n:0}]),o(this,`kbdT`,0),o(this,`errs`,0),o(this,`acts`,new Map),this.input=e,addEventListener(`gamepadconnected`,e=>{ot=e.gamepad,this.seen=``}),addEventListener(`gamepaddisconnected`,e=>{let t=e.gamepad;t&&this.acts.delete(t.index),ot=null,this.seen=``,this.releaseAll(),gt(!1)}),addEventListener(`mousemove`,e=>{e.isTrusted&&L&&!R&&Math.abs(e.movementX)+Math.abs(e.movementY)>(It()?40:2)&&gt(!1)}),addEventListener(`keydown`,e=>{e.isTrusted&&L&&gt(!1)}),addEventListener(`pointerdown`,e=>{e.isTrusted&&L&&!(e.pointerType===`touch`&&performance.now()-jt<5e3)&&gt(!1)},{capture:!0});let t=()=>{this.releaseAll(),this.prev=[],this.navDir=``};addEventListener(`blur`,t),addEventListener(`focus`,()=>{t(),this.seen=``}),document.addEventListener(`visibilitychange`,()=>{t(),document.hidden||(this.seen=``)})}update(e,t){try{this.step(e,t)}catch(e){this.errs++%300==0&&console.error(`[pokebonk] mando`,e),this.releaseAll(),this.prev=[]}}baseline(e,t){this.seen=t,Wt=e.id;let n=Array.from(e.axes),r=Ot(e.id);this.learned=!!r;let i=e.mapping!==`standard`&&n.length>=6&&(/xbox|x-box|xinput|045e|gamesir|microsoft|steam|valve|28de/i.test(e.id)||n[2]<-.9&&n[5]<-.9);this.layout=e.mapping===`standard`?`std`:i?`xlinux`:`generic`,this.dpadAx=this.layout===`xlinux`&&n.length>=8&&Math.abs(n[6])<.3&&Math.abs(n[7])<.3,this.trigRest=[n[2]??0,n[5]??0],this.hat=this.layout===`generic`&&(n[9]??0)>1.1,this.rmap=r??Et,Ie(/054c|dualsense|dualshock|playstation|ps5|ps4/i.test(e.id)?`ps`:/057e|nintendo|switch|joy-?con|pro controller/i.test(e.id)?`ns`:`xb`);let{down:a,ax:o}=this.view(e);this.rest=Array(16).fill(0).map((e,t)=>{let n=o[t]??0;return this.layout!==`generic`&&Math.abs(n)>.3?0:n}),this.prev=a;let[,,s]=this.radial(o,Tt,qe),[,,c]=this.radial(o,this.rmap,Je);this.hi=[s>Xe,c>Xe];for(let e of this.win)e.t=0,e.n=0,e.nx=e.ny=9,e.xx=e.xy=-9}view(e){let t=e.buttons.map(e=>e.pressed||e.value>.5),n=Array.from(e.axes);if(this.layout===`xlinux`){let e=Array(17).fill(!1);for(let n=0;n<6;n++)e[n]=!!t[n];return e[He]=!!t[6],e[Ue]=!!t[7],e[16]=!!t[8],e[10]=!!t[9],e[11]=!!t[10],e[Be]=(n[2]??-1)-this.trigRest[0]>.5||!!t[Be],e[Ve]=(n[5]??-1)-this.trigRest[1]>.5||!!t[Ve],this.dpadAx?(e[N]=n[7]<-.5,e[P]=n[7]>.5,e[F]=n[6]<-.5,e[I]=n[6]>.5):t.length>=15&&n.length<8&&(e[N]=!!t[11],e[P]=!!t[12],e[F]=!!t[13],e[I]=!!t[14]),{down:e,ax:this.learned?n:[n[0]??0,n[1]??0,n[3]??0,n[4]??0]}}return{down:t,ax:n}}radial(e,t,n){let r=((e[t.xi]??0)-this.rest[t.xi])*t.xs,i=((e[t.yi]??0)-this.rest[t.yi])*t.ys,a=Math.hypot(r,i);if(a<n)return[0,0,a];let o=Math.min(1,(a-n)/(1-n))/a;return[r*o,i*o,a]}drift(e,t,n,r){let i=this.win[e],a=n[t.xi]??0,o=n[t.yi]??0;if(i.t+=r,i.nx=Math.min(i.nx,a),i.xx=Math.max(i.xx,a),i.ny=Math.min(i.ny,o),i.xy=Math.max(i.xy,o),i.t<2)return;let s=Math.max(i.xx-i.nx,i.xy-i.ny),c=Math.hypot(a-this.rest[t.xi],o-this.rest[t.yi]),l=c>Math.max(qe,Je)?.006:.025;s<l&&c>.02&&c<.6?++i.n>=(c>.3||l<.025?2:1)&&((this.layout===`generic`||Math.hypot(a,o)<.45)&&(this.rest[t.xi]=a,this.rest[t.yi]=o),i.n=0):i.n=0,i.t=0,i.nx=i.ny=9,i.xx=i.xy=-9}runLearn(e,t){let n=zt;if(n.base.length||(n.base=e.slice()),(n.t+=t)>20){zt=null,n.cb(`fail`);return}let r=-1,i=0,a=0;for(let t=2;t<Math.min(e.length,9);t++){let o=e[t]-n.base[t];a=Math.max(a,Math.abs(o)),t!==n.xi&&Math.abs(o)>Math.abs(i)&&(i=o,r=t)}n.armed?r<0||Math.abs(i)<.6||(n.phase===`right`?(n.xi=r,n.xs=i>0?1:-1,n.phase=`up`,n.armed=!1,n.t=0,n.cb(`up`)):(kt(Wt,{xi:n.xi,xs:n.xs,yi:r,ys:i>0?-1:1}),zt=null,Bt=!0,this.seen=``,n.cb(`done`))):a<.25&&(n.armed=!0)}step(e,t){let n=this.poll();if(!n){(this.held.size||(this.input.stickX||this.input.stickY)&&!this.input.touchStick)&&this.releaseAll();return}let r=n.id+`#`+n.index;if(r!==this.seen||Bt){Bt=!1,this.baseline(n,r),this.releaseAll();return}let{down:i,ax:a}=this.view(n);if(zt){this.runLearn(Array.from(n.axes),e),this.prev=i;return}if(this.hat){let e=n.axes[9]??1.29,t=Math.abs(e)<=1.05?Math.round((e+1)*3.5):-1;i[N]=t===7||t===0||t===1,i[I]=t>=1&&t<=3,i[P]=t>=3&&t<=5,i[F]=t>=5&&t<=7}if(this.layout===`generic`&&!this.hat&&(i[N]=i[P]=i[F]=i[I]=!1),R){this.releaseAll();let e=performance.now();if(Ct||=e,(!i.some(Boolean)||e-Ct>1e3)&&(St=!0),St){let e=i.findIndex((e,t)=>e&&!this.prev[t]);if(e===Ue){let e=R;R=null,e(-1)}else if(e>=0){let t=R;R=null,this.blocked=new Set(i.map((e,t)=>e?t:-1).filter(e=>e>=0)),t(e)}}this.prev=i;return}if(Lt){Lt=!1;for(let e of[Tt,this.rmap])for(let t of[e.xi,e.yi])Math.abs(a[t]??0)<.85&&(this.rest[t]=a[t]??0);dispatchEvent(new CustomEvent(`pb-pad-cal`))}let o=this.rmap,[s,c,l]=this.radial(a,Tt,qe),[u,d,f]=this.radial(a,o,Je);this.drift(0,Tt,a,e),this.drift(1,o,a,e);let p=i.some((e,t)=>e&&!this.prev[t]),m=l>Xe&&!this.hi[0]||f>Xe&&!this.hi[1];if(this.hi=[l>Xe,f>Xe],(p||m)&&performance.now()-At>Mt&&(L||ct(),L||this.input.releaseMoveKeys(),gt(!0)),!L){for(let e of[0,1,o.xi,o.yi]){let t=a[e]??0;Math.abs(t-this.rest[e])<.12&&Math.abs(t)<.3&&(this.rest[e]+=(t-this.rest[e])*.05)}this.active&&(this.active=!1,this.releaseAll()),this.prev=i;return}this.active=!0,(this.kbdT-=e)<=0&&(this.kbdT=.4,xt(),yt());let h=document.documentElement.classList;h.contains(`pad-menu`)===t&&h.toggle(`pad-menu`,!t),t!==this.wasPlay&&(this.releaseAll(),this.navDir=``,t||(this.lostT=0),this.blocked=new Set(i.map((e,t)=>e&&t!==N&&t!==P&&t!==F&&t!==I?t:-1).filter(e=>e>=0)),this.grace=t?0:et),this.wasPlay=t;for(let e of this.blocked)i[e]||this.blocked.delete(e);this.grace=Math.max(0,this.grace-e);let g=this.input,_=e=>i[e]&&!this.blocked.has(e),v=e=>_(e)&&!this.prev[e]&&this.grace<=0;if(t){Qt(null),g.stickX=s,g.stickY=-c;let t=e=>it&&(e===N||e===P||e===F||e===I);if(it&&!s&&!c&&(i[N]||i[P]||i[F]||i[I])){let e=+!!i[I]-!!i[F],t=+!!i[N]-!!i[P],n=Math.hypot(e,t)||1;g.stickX=e/n,g.stickY=t/n}let n=Ze*e/.0024;g.look(Math.sign(u)*u*u*n,Math.sign(d)*d*d*n*.7),!it&&(i[N]||i[P])&&g.zoom((i[N]?-6:6)*e);let r=this.spare;r.clear();let a=!1;for(let e=0;e<i.length;e++){if(!_(e)||t(e))continue;if(e===Ue){r.add(`Escape`);continue}if(e===He&&!Ge.has(e)){r.add(`Tab`);continue}let n=Ge.get(e);if(n===`lock`){this.prev[e]||(a=!0);continue}let i=n&&We[n];i&&r.add(i)}for(let e of this.held)r.has(e)||g.touchKey(e,!1);for(let e of r)this.held.has(e)||g.touchKey(e,!0);this.spare=this.held,this.held=r,a&&(g.mouseClicked[2]=!0)}else g.stickX=g.stickY=0,this.menu(e,i,v,s,c,u,d);this.prev=i}poll(){let e=[];try{e=navigator.getGamepads?.()??[]}catch{}let t=performance.now(),n=null,r=-1/0;for(let i=0;i<e.length;i++){let a=e[i];if(!a||!a.connected||a.buttons.length<4&&a.axes.length<2)continue;let o=Array.from(a.buttons,e=>e.pressed||e.value>.5),s=Array.from(a.axes),c=this.acts.get(a.index);if(!c||c.id!==a.id)c={id:a.id,b:o,a:s,t:-1e9},this.acts.set(a.index,c);else{let e=o.some((e,t)=>e&&!c.b[t]);if(!e){for(let t=0;t<Math.min(s.length,8);t++)if(Math.abs(s[t]-(c.a[t]??0))>.12){e=!0;break}}e&&(c.t=t,a.index===ot?.index&&(jt=t)),c.b=o,c.a=s}let l=a.index===ot?.index&&a.id===ot?.id,u=c.t+(l?1500:0)+(a.mapping===`standard`?2:0)+ +(a.buttons.length>=10);u>r&&(n=a,r=u)}return n&&(ot=n),n}releaseAll(){tt.clear();for(let e of this.held)this.input.touchKey(e,!1);this.held.clear(),this.input.touchStick||(this.input.stickX=this.input.stickY=0)}menu(e,t,n,r,i,a,o){let s=!1;if((this.lostT-=e)<=0){if(this.lostT=.1,!z||!z.isConnected||!nn(z)){let e=(z&&!z.isConnected?Xt():null)??sn();e||(this.lostT=.3),s=!!e,Qt(e)}else{let e=z.getBoundingClientRect();Yt={x:e.left+e.width/2,y:e.top+e.height/2,w:e.width,h:e.height}}}let c=t[N]||i<-.45?`up`:t[P]||i>.45?`down`:t[F]||r<-.45?`left`:t[I]||r>.45?`right`:``;if(c===this.navDir?c&&(this.navT-=e)<=0&&(this.navT=$e,qt(c)):(this.navDir=c,this.navT=Qe,c&&!s&&qt(c)),n(A(`confirm`))){if(z?.isConnected&&nn(z)){let e=an();pn(e&&e!==z&&!e.contains(z)&&!z.contains(e)&&on(z)?e:z)}else Qt(sn())}if(n(A(`back`))||n(Ue)){let e=document.querySelector(`.modal`);mn(`Escape`),e&&setTimeout(()=>{let t=e.isConnected?e.querySelector(`.shop-exit`):null;t&&nn(t)&&pn(t)},120)}if(tt.clear(),document.querySelector(`.modal`))for(let e of[`interact`,`reroll`,`skip`,`banish`]){let r=A(e);r!==A(`confirm`)&&r!==A(`back`)&&(t[r]&&!this.blocked.has(r)&&tt.add(e),n(r)&&dispatchEvent(new CustomEvent(`pb-window-act`,{detail:e})))}if(Gt.move&&(a||o))Gt.move(a,o,e);else if(o){let t=fn(z)??dn();t&&(t.scrollTop+=o*900*e)}(n(Re)||n(ze))&&_n(n(ze)?1:-1)}};function qt(e){let t=z;if(t instanceof HTMLInputElement&&t.type===`range`&&(e===`left`||e===`right`)){let n=Number(t.step)||1,r=Math.min(Number(t.max),Math.max(Number(t.min),Number(t.value)+(e===`right`?n:-n)));t.value=String(r),t.dispatchEvent(new Event(`input`,{bubbles:!0})),t.dispatchEvent(new Event(`change`,{bubbles:!0}));return}if(t instanceof HTMLSelectElement&&(e===`left`||e===`right`)){t.selectedIndex=Math.max(0,Math.min(t.options.length-1,t.selectedIndex+(e===`right`?1:-1))),t.dispatchEvent(new Event(`change`,{bubbles:!0}));return}if(!t||!t.isConnected||!nn(t)){Qt(sn());return}let n=cn(t,e);if(n)Qt(n);else if(e===`up`||e===`down`){let n=fn(t)??dn();n&&n.scrollBy({top:(e===`down`?1:-1)*Math.max(120,n.clientHeight*.4),behavior:`smooth`})}}var z=null,Jt=()=>z?.isConnected?z:null,Yt=null;function Xt(){let e=Yt;if(!e)return null;for(let t of rn()){let n=t.getBoundingClientRect();if(e.x>=n.left&&e.x<=n.right&&e.y>=n.top&&e.y<=n.bottom&&Math.abs(n.width-e.w)<e.w*.3+4&&Math.abs(n.height-e.h)<e.h*.3+4)return t}return null}function Zt(e){return e instanceof HTMLTextAreaElement||e instanceof HTMLInputElement&&/^(text|search|email|password|url|tel|number)$/.test(e.type)}function Qt(e){if(z===e)return;if(z?.classList.remove(`pad-focus`),z=e,!e){Yt=null;return}let t=e.getBoundingClientRect();if(Yt={x:t.left+t.width/2,y:t.top+t.height/2,w:t.width,h:t.height},e.classList.add(`pad-focus`),Zt(e)){let t=document.activeElement;t&&t!==document.body&&t!==e&&Zt(t)&&t.blur()}else try{e.focus({preventScroll:!0})}catch{}e.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`smooth`})}var $t=`button, a[href], input:not([type=hidden]), select, textarea, [tabindex]:not([tabindex="-1"])`;function en(e){if(e.disabled)return!1;let t=e.getBoundingClientRect();return t.width>2&&t.height>2}var tn=[[.5,.5],[.5,.8],[.5,.2],[.2,.5],[.8,.5]];function nn(e){if(!en(e)||e.closest(`[aria-hidden="true"], .rotate-hint`))return!1;let t=e.getBoundingClientRect();for(let[n,r]of tn){let i=t.left+t.width*n,a=t.top+t.height*r;if(i<0||a<0||i>=innerWidth||a>=innerHeight)continue;let o=document.elementFromPoint(i,a);if(o&&(o===e||e.contains(o)||o.contains(e)))return!0}let n=fn(e);if(!n||n===document.scrollingElement)return!1;let r=n.getBoundingClientRect(),i=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),Math.min(innerHeight-1,Math.max(0,r.top+Math.min(r.height,40)/2)));return!!i&&(n===i||n.contains(i))}function rn(){let e=new Set;for(let t of document.body.querySelectorAll($t))t.closest(`.switch[tabindex="-1"], .cchat-btn`)||e.add(t);for(let t of document.body.querySelectorAll(`div, span, li, img, label, i`)){if(getComputedStyle(t).cursor!==`pointer`)continue;let n=t.parentElement;n&&getComputedStyle(n).cursor===`pointer`||e.add(t)}return[...e].filter(t=>{for(let n=t.parentElement;n;n=n.parentElement)if(e.has(n))return!1;return!0}).filter(nn)}function an(){for(let t of rn())for(let n of t.querySelectorAll(`kbd[data-k]`)){let r=(n.dataset.k??``).trim();if((r===`Enter`||r===`Intro`||r===e(`Intro`))&&n.style.display!==`none`)return t}return null}function on(e){return e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement||e.matches(`.on, .sel, .selected, .active, .current, [aria-selected="true"], [aria-pressed="true"]`)&&!e.matches(`button.btn, .tab, .st-tab, .pz-tab, [role=tab]`)}function sn(){let e=rn();return e.length?e.find(e=>e.matches(`.cards .card`))??e.find(e=>e.matches(`.btn.green, .btn.big, .play-btn`))??e.find(e=>e.closest(`.modal, .season-modal`))??e[0]:null}function cn(e,t){let n=rn(),r=t===`left`||t===`right`;return ln(n,e,t,`band`)??ln(n,e,t,`cone`)??(r?null:ln(n,e,t,`any`))}function ln(e,t,n,r){let i=t.getBoundingClientRect(),a=i.left+i.width/2,o=i.top+i.height/2,s=null,c=1/0;for(let l of e){if(l===t)continue;let e=l.getBoundingClientRect(),u=e.left+e.width/2,d=e.top+e.height/2,f=n===`left`||n===`right`,p=n===`right`?u-a:n===`left`?a-u:n===`down`?d-o:o-d;if(p<=4)continue;let m=f?Math.min(i.bottom,e.bottom)-Math.max(i.top,e.top):Math.min(i.right,e.right)-Math.max(i.left,e.left),h=Math.abs(f?d-o:u-a);if(r===`band`&&m<=2||r!==`band`&&(n===`right`?e.left<i.right-8:n===`left`?e.right>i.left+8:n===`down`?e.top<i.bottom-8:e.bottom>i.top+8)||r===`cone`&&h>p*.4)continue;let g=p+h*(m>0?.3:2.5);g<c&&(c=g,s=l)}return s}var un={el:null,t:0};function dn(){let e=performance.now();if(un.el?.isConnected&&e-un.t<400)return un.el;let t=[...document.querySelectorAll(`.modal, .season-modal`)].pop()??document.body,n=null,r=0;for(let e of t.querySelectorAll(`div, section, main, ul`)){if(e.scrollHeight<=e.clientHeight+4)continue;let t=getComputedStyle(e).overflowY;if(t!==`auto`&&t!==`scroll`)continue;let i=e.getBoundingClientRect();i.width<80||i.height<80||i.bottom<0||i.top>innerHeight||i.width*i.height>r&&(r=i.width*i.height,n=e)}return un={el:n,t:e},n}function fn(e){for(let t=e?.parentElement??null;t;t=t.parentElement){let e=getComputedStyle(t).overflowY;if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight+4)return t}return null}function pn(e){if(e instanceof HTMLInputElement&&Zt(e)){e.focus();return}if(e instanceof HTMLSelectElement){e.focus();try{e.showPicker?.()}catch{}return}if(e instanceof HTMLTextAreaElement){e.focus();return}let t=e.getBoundingClientRect(),n={bubbles:!0,cancelable:!0,clientX:t.left+t.width/2,clientY:t.top+t.height/2,pointerType:`mouse`};e.dispatchEvent(new PointerEvent(`pointerdown`,n)),e.dispatchEvent(new MouseEvent(`mousedown`,n)),e.dispatchEvent(new PointerEvent(`pointerup`,n)),e.dispatchEvent(new MouseEvent(`mouseup`,n)),e.click()}function mn(e){let t=document.activeElement,n=t&&t!==document.documentElement&&t.isConnected?t:document.body;n.dispatchEvent(u(new KeyboardEvent(`keydown`,{key:e,code:e,bubbles:!0,cancelable:!0}))),n.dispatchEvent(u(new KeyboardEvent(`keyup`,{key:e,code:e,bubbles:!0,cancelable:!0})))}var hn=`.st-tab, .tab, .tabs > *, .pz-tab, [role=tab], [class$="-tab"], [class*="-tab "], .seg[class*="-tabs"] > *, [class*="-tabs"] > button`,gn=e=>e.classList.contains(`on`)||e.classList.contains(`active`)||e.getAttribute(`aria-selected`)===`true`||e.getAttribute(`aria-pressed`)===`true`;function _n(e){let t=rn().filter(e=>e.matches(hn)),n=new Map;for(let e of t){let t=n.get(e.parentElement);t?t.push(e):n.set(e.parentElement,[e])}let r=[...n.values()].find(e=>e.length>1&&e.some(gn))??[...n.values()].find(e=>e.length>1)??(t.length>1?t:null);if(!r)return;let i=r[(Math.max(0,r.findIndex(gn))+e+r.length)%r.length];pn(i),setTimeout(()=>{z?.isConnected||Qt(sn())},50)}var vn=()=>({ok:M(`confirm`),back:M(`back`),tabs:j(Re)+`/`+j(ze)}),yn=()=>[[M(`jump`),e(`Saltar (mantén para planear)`)],[M(`dash`)+` / `+j(Be),e(`Deslizar (en el aire, caída en picado)`)],[M(`interact`),e(`Interactuar`)],[M(`ult`)+` / `+j(Ve),e(`Ultimate`)],[M(`lock`),e(`Fijar objetivo`)],[M(`aim`),e(`Apuntado auto/manual`)],[j(Ue),e(`Pausa`)],[j(He),e(`Mapa de la zona (mantén)`)],[M(`release`),e(`Soltar al Alfa caído / marcar (cooperativo)`)],[M(`incense`),e(`Incienso (abre una grieta)`)],[M(`incense`),e(`Mantén con 3 Inciensos: grieta fusionada`)],[M(`bag`),e(`Mochila (Expedición)`)],[M(`bag`),e(`Subidas de nivel en espera: abrirlas, o guardarlas si no hay`)],[e(`Stick derecho`),e(`Cámara`)],[e(`Cruceta`),e(`Zoom`)]],B=window.pokebonkDesktop??null,bn=`pb-render-res`;function xn(){if(!B)return 0;try{let e=Number(localStorage.getItem(bn));return Number.isFinite(e)?e:0}catch{return 0}}function Sn(e){try{e?localStorage.setItem(bn,String(e)):localStorage.removeItem(bn)}catch{}}B&&B.display().then(e=>{e&&!e.vsyncNext&&B.setDisplay({vsync:!0})}).catch(()=>{});var Cn=matchMedia(`(pointer: coarse)`),wn=`pokebonk.touch`,V=new URLSearchParams(location.search).get(`touch`)??(()=>{try{let e=localStorage.getItem(wn);return e===`on`?`1`:e===`off`?`0`:null}catch{return null}})(),Tn=()=>!Pt()&&(Cn.matches||navigator.maxTouchPoints>0&&!matchMedia(`(any-pointer: fine)`).matches),H=V?V===`1`:Tn(),En=[];function Dn(e){return En.push(e),()=>{let t=En.indexOf(e);t>=0&&En.splice(t,1)}}var On=()=>V===`1`?`on`:V===`0`?`off`:`auto`;function kn(e){try{e===`auto`?localStorage.removeItem(wn):localStorage.setItem(wn,e)}catch{}V=e===`on`?`1`:e===`off`?`0`:null,An(V?V===`1`:Tn())}function An(e){if(e!==H){H=e,document.documentElement.classList.toggle(`touch`,e),U();for(let e of En)e()}}var jn=480,Mn=1100,Nn=560,Pn=`pokebonk.uiscale`,Fn=()=>{try{let e=Number(localStorage.getItem(Pn));return e>=.6&&e<=1.3?e:1}catch{return 1}};function In(e){try{e===1?localStorage.removeItem(Pn):localStorage.setItem(Pn,String(e))}catch{}Ln=``,U()}var Ln=``,Rn=``,zn=1,Bn=0,Vn=0,Hn=[],Un=!1;function Wn(){Hn.length=0,Un=!1,Rn=``}function U(){let e=document.querySelector(`meta[name=viewport]`);if(!e)return;let t=screen.width,n=screen.height,r=matchMedia(`(orientation: landscape)`).matches,i=r?Math.max(t,n):Math.min(t,n),a=r?Math.min(t,n):Math.max(t,n);if(H&&r){let e=window.visualViewport,t=e&&e.scale||zn,n=(e?e.height:innerHeight)*t,r=(e?e.width:innerWidth)*t;n>a*.6&&n<a&&(a=Math.round(n)),r>i*.6&&r<i&&(i=Math.round(r)),Math.abs(a-Bn)<=2&&Math.abs(i-Vn)<=2&&(a=Bn,i=Vn)}Bn=a,Vn=i;let o=navigator.maxTouchPoints>1&&/Macintosh|iPad/.test(navigator.userAgent)&&!nr()?``:`, viewport-fit=cover`,s=`width=device-width, initial-scale=1`+o,c=H&&r&&a<jn,l=H?Fn():1;if(l<1&&H&&r&&(l=Math.max(l,(c?jn:a)/Nn)),c||l!==1){let e=Math.max(320,Math.round((c?Math.min(Mn,Math.round(i*jn/a)):i)/l)),t=(i/e).toFixed(4);s=`width=${e}, initial-scale=${t}, minimum-scale=${t}, maximum-scale=${t}, user-scalable=no${o}`,zn=Number(t)}else(H||navigator.maxTouchPoints>0)&&(s+=`, minimum-scale=1, maximum-scale=1, user-scalable=no`),zn=1;let u=performance.now();if(s!==Rn){for(Rn=s,Hn.push(u);Hn.length&&u-Hn[0]>3e3;)Hn.shift();Hn.length>6&&(Un=!0)}Un&&(s=`width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no`+o,zn=1),s!==Ln&&(Ln=s,e.content=s)}var Gn=!1,Kn=`pb-fs-off`,qn=()=>{try{return localStorage.getItem(Kn)===`1`}catch{return!1}},Jn=e=>{try{e?localStorage.setItem(Kn,`1`):localStorage.removeItem(Kn)}catch{}};function Yn(e=!1){if(!H||document.fullscreenElement||e&&qn())return;e||Jn(!1);let t=document.documentElement;try{let e=t.requestFullscreen?t.requestFullscreen({navigationUI:`hide`}):(t.webkitRequestFullscreen?.(),void 0);Promise.resolve(e).then(()=>(Gn=!0,screen.orientation.lock?.(`landscape`))).catch(()=>{})}catch{}}var Xn=()=>!!document.fullscreenElement||!!B?.fullscreen?.();async function Zn(){if(B?.fullscreen){await B.setDisplay({mode:Xn()?`window`:`fullscreen`});return}if(document.fullscreenElement){Gn=!1,Jn(!0),await document.exitFullscreen().catch(()=>{});return}if(Jn(!1),H){Yn();return}let e=document.documentElement;try{await(e.requestFullscreen?e.requestFullscreen({navigationUI:`hide`}):e.webkitRequestFullscreen?.())}catch{}W()}var Qn=()=>!!B?.fullscreen||!!navigator.keyboard?.lock,$n=!1;function er(e){$n!==e&&($n=e,W())}function W(){let e=navigator.keyboard;if(!document.fullscreenElement||!$n)try{e?.unlock?.()}catch{}else e?.lock?.([`Escape`,`KeyW`,`KeyT`,`KeyN`])?.catch(()=>{tr++<4&&setTimeout(W,300*tr)})}var tr=0,nr=()=>navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches||matchMedia(`(display-mode: fullscreen)`).matches,rr=()=>(/iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!nr()&&!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen),ir=()=>!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);function ar(){document.documentElement.classList.toggle(`touch`,H);let t=document.createElement(`div`);t.className=`rotate-hint`,t.innerHTML=`<div><img class="pix" src="${m(`ui/icons/rotate.png`)}" alt=""><b>${e(`Gira tu dispositivo`)}</b><span>${e(`PokéBonk se juega en horizontal`)}</span><span class="rotate-lock">${e(`Si no gira, desactiva el bloqueo de orientación de tu dispositivo`)}</span><button class="rotate-skip">${e(`Jugar así de todos modos`)}</button></div>`,t.querySelector(`.rotate-skip`).addEventListener(`click`,()=>{document.documentElement.classList.add(`rotate-ok`),U()}),matchMedia(`(orientation: landscape)`).addEventListener?.(`change`,e=>{e.matches&&document.documentElement.classList.remove(`rotate-ok`)}),document.body.append(t),U(),document.addEventListener(`fullscreenchange`,()=>{tr=0,W()}),addEventListener(`focus`,()=>{tr=0,W()}),document.addEventListener(`visibilitychange`,()=>{document.hidden||(tr=0,W())}),document.addEventListener(`pointerlockchange`,()=>W());let n=new Set;addEventListener(`keydown`,e=>{e.code&&n.add(e.code)},!0),addEventListener(`keyup`,e=>{n.delete(e.code)},!0),addEventListener(`blur`,()=>n.clear()),setInterval(()=>{document.fullscreenElement&&$n&&!document.hidden&&!n.size&&(tr=0,W())},2500),addEventListener(`keydown`,e=>{e.code===`Escape`&&document.fullscreenElement&&$n&&!e.repeat&&(tr=0,W())},!0),document.addEventListener(`fullscreenchange`,()=>{let e=()=>{Ln=``,U()};if(e(),setTimeout(e,250),setTimeout(e,700),document.fullscreenElement&&H)try{screen.orientation.lock?.(`landscape`)?.catch(()=>{})}catch{}}),addEventListener(`orientationchange`,()=>setTimeout(U,120)),addEventListener(`resize`,U),addEventListener(`pointerdown`,e=>{V||(e.pointerType===`touch`?An(!0):e.pointerType===`mouse`&&An(!1))},{capture:!0});let r=/Windows NT|Linux x86_64|CrOS|X11/.test(navigator.userAgent)&&!/Android|Mobile|iPhone|iPad/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints<=1;ht(()=>{L&&!V&&H&&r&&An(!1)}),addEventListener(`pointermove`,e=>{!V&&H&&e.pointerType===`mouse`&&(e.movementX||e.movementY)&&An(!1)},{capture:!0});let i=!1,a=()=>{let e=document.querySelector(`meta[name=viewport]`),t=(window.visualViewport?.scale??1)>zn*1.03;e&&H&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1||t)&&(e.content=`width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover`,zn=1,Bn=0,Vn=0,requestAnimationFrame(()=>{Ln=``,U(),scrollTo(0,0)}),setTimeout(()=>{Ln=``,U()},400))};addEventListener(`pageshow`,()=>{Wn(),a()});let o=0;addEventListener(`touchend`,e=>{if(!H||e.touches.length||!e.cancelable)return;let t=performance.now(),n=e.target;(n===document.body||n===document.documentElement||n?.id===`game`||n?.closest?.(`.tc`))&&t-o<350&&e.preventDefault(),o=t},{capture:!0,passive:!1}),window.visualViewport?.addEventListener(`resize`,()=>{H&&(window.visualViewport?.scale??1)>1.02&&!(document.activeElement instanceof HTMLInputElement||document.activeElement instanceof HTMLTextAreaElement)&&a()}),addEventListener(`orientationchange`,()=>{Wn(),a(),setTimeout(a,500),setTimeout(a,1200)}),document.addEventListener(`visibilitychange`,()=>{document.hidden||(Wn(),a()),document.hidden?i=Gn&&!!document.fullscreenElement:i&&document.fullscreenElement&&(i=!1)}),document.addEventListener(`fullscreenchange`,()=>{!document.fullscreenElement&&document.hidden&&Gn&&(i=!0)});let s=0;document.addEventListener(`visibilitychange`,()=>{document.hidden&&(s=performance.now())}),document.addEventListener(`fullscreenchange`,()=>{if(document.fullscreenElement||!Gn)return;let e=performance.now();setTimeout(()=>{document.fullscreenElement||document.hidden||s>=e-100||!Gn||(Gn=!1,Jn(!0))},700)}),addEventListener(`pointerup`,()=>{i&&(i=!1,H&&Gn&&!document.fullscreenElement&&Yn())},{capture:!0}),document.addEventListener(`selectstart`,e=>{H&&(((e.target instanceof Element?e.target:e.target?.parentElement)??null)?.closest(`input, textarea, [contenteditable], .nw-body, .fb-msg`)||e.preventDefault())}),document.addEventListener(`contextmenu`,e=>{H&&!e.target?.closest?.(`input, textarea`)&&e.preventDefault()}),document.addEventListener(`gesturestart`,e=>e.preventDefault())}function or(t,n=!1){let r=L?e(`Pulsa {k}`,{k:ft(t)}):H?e(t===`E`?`Toca el botón de acción`:`Toca el botón de la Ultimate`):e(`Pulsa {k}`,{k:je(t===`E`?`interact`:`ult`)});return n?r[0].toLowerCase()+r.slice(1):r}var sr=()=>H&&Math.min(screen.width,screen.height)<600,cr=`pb-battery`,lr=()=>{try{let e=localStorage.getItem(cr);return e===`1`||e!==`0`&&void 0}catch{return}},ur=e=>{try{e===void 0?localStorage.removeItem(cr):localStorage.setItem(cr,e?`1`:`0`)}catch{}},dr=e=>{let t=Number(e??(H?60:0));return t>=20&&t<=240?t:0},fr=e=>lr()??sr(),pr={gb:1,magma:2,crystal:3,metal:4,holo:5,shadow:6,galaxy:7,neon:8,stone:9,ink:10,flame:11,aurora:12,ember:13,verdant:14,tidal:15,astral:16,prism:17,divine:18,psionic:19,spectre:20,storm:21,kintsugi:22,sakura:23,vitral:24,abyss:25,dawn:26,relief:27,ukiyo:28,glitch:29,calavera:30,synth:31,geode:32,candy:33,frost:34,gothic:35,circuit:36,toxic:37},mr=e=>[parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255],hr=e=>e-Math.floor(e),G=e=>e<0?0:e>1?1:e,K=(e,t)=>hr(Math.sin(e*12.9898+t*78.233)*43758.5453),q=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],J=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],gr=(e,t,n)=>G((.299*e+.587*t+.114*n-.08)/.84);function Y(e,t){let n=G(t)*3,r=Math.min(2,Math.floor(n));return q(e[r],e[r+1],n-r)}var _r=(e,t,n)=>e[Math.min(n-1,Math.floor(G(t)*n))],X=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=K(n,r),l=K(n+1,r),u=K(n,r+1),d=K(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s},Z=[1,1,1],Q=e=>e-Math.floor(e);function vr(e,t,n,r,i,a){let o=Math.floor(t*5+.5)/5,s=Y(e,o*.62+.04);o>.75&&(s=q(s,e[2],.4));let c=X(n*.15+3.1,r*.15),l=X(n*.31+9.7,r*.31+i*.1),u=Math.abs(c+l*.35-.675),d=.5+.5*Math.sin(i*3-(n+r)*.09+l*5);u<.03?s=d>.7?J(e[3],1.1):J(e[2],1.25):u<.06&&(s=q(s,e[2],.55*d));let f=X(n*.28,r*.2+i*5)+.5*X(n*.6+5,r*.45+i*9),p=a>1.5?.82:a>.5?1.12:1.36;return f>p+.35?s=J(e[3],1.1):f>p+.15?s=J(e[2],1.2):f>p&&(s=J(e[1],1.3)),K(Math.floor(n/2),Math.floor((r+i*26)/2))>.985&&t>.1&&(s=J(e[3],1.1)),s}function yr(e,t,n,r,i){let a=Math.floor(r/5),o=(n+a%2*3)/6,s=Math.floor(o),c=o-s,l=(r-a*5+.5)/5,u=K(s,a),d=Math.abs(c-.5)*2+Math.abs(l-.5)*2<.95,f=Math.floor(G(t*.95+(u-.5)*.22)*5+.5)/5,p;p=d?Y(e,Math.min(1,f*.9+.05+(Math.abs(c-.5)<.09?.14:0))):Y(e,t*.5),d&&u>.4&&Math.sin((n*.5-r*.8)*.1-i*.7)>.84&&(p=e[3]);let m=Q((n+4*Math.sin(r*.14+i*.8))/18),h=Math.abs(m-.5)*18;h<.6?p=q(e[1],e[2],.5):h<1.1?p=q(p,e[0],.7):h<3&&r%9<2&&m>.5==(Math.floor(r/9)%2==0)&&(p=e[2]);let g=Math.floor(n/11),_=Math.floor(r/11),v=K(g+7,_+3);if(v>.8){let t=g*11+3+Math.floor(v*50)%5,a=_*11+3+Math.floor(v*70)%5,o=.5+.5*Math.sin(i*1.1+v*40),s=n-t,c=r-a,l=Math.abs(s)+Math.abs(c);l===0?p=o>.2?[1,.88,.3]:e[3]:l<=o*3.3&&o>.2&&(p=Math.abs(s+c)&1?[1,.93,.97]:[1,.7,.88])}return K(Math.floor(n/2)+11,Math.floor((r+i*9)/2))>.985&&(p=q(e[3],Z,.5)),p}function br(e,t,n,r,i,a){let o=Y(e,t*.7+.12);o=q(o,e[1],G(r*.006)*.25);let s=(1-Math.abs(2*X(n*.09+i*.35,r*.09+i*.2)-1))*(1-Math.abs(2*X(n*.13-i*.28+20,r*.13+i*.22+7)-1));s>.72?o=q(o,Z,.75):s>.55&&(o=q(o,e[3],.55)),t>.35&&Q((n+r*.7)*.028-i*.22)<.03&&(o=Z),Q((r+2*Math.sin(n*.22+i*2.2))*.02-i*.18)<.045&&(o=q(o,e[3],.65));let c=Math.floor(r+Math.floor(i*14)+K(Math.floor(n/7),7)*40),l=Math.floor(n/7),u=Math.floor(c/15),d=K(l+2,u);if(d>.86){let t=n-(l*7+3+Math.round(Math.sin(c*.3+d*6))),r=c-(u*15+7),i=Math.sqrt(t*t+r*r);t===-1&&r===-1?o=Z:Math.abs(i-2.1)<.55?o=q(o,Z,.8):i<1.6&&(o=q(o,e[3],.25))}let f=X(n*.35+i*1.2,r*.35-i*.4);return a>1.5?f>.4&&(o=Z):a>.5&&f>.62&&(o=q(o,e[3],.8)),o}var xr=e=>[.6+.4*Math.cos(6.2832*e),.6+.4*Math.cos(6.2832*(e+.33)),.6+.4*Math.cos(6.2832*(e+.66))],Sr=(e,t,n,r,i,a)=>{let o=i-n,s=a-r,c=G(((e-n)*o+(t-r)*s)/Math.max(1e-6,o*o+s*s)),l=e-n-o*c,u=t-r-s*c;return Math.sqrt(l*l+u*u)},Cr=(e,t)=>[e*12+2+Math.floor(K(e,t+31)*8),t*12+2+Math.floor(K(e+17,t)*8)];function wr(e,t,n,r,i,a){let o=Y(e,Math.floor((t*.6+.04)*6+.5)/6),s=G((X(n*.07+i*.15,r*.07-i*.05)+.5*X(n*.15-i*.1+4,r*.15+2)-.75)*1.8);s>0&&(o=q(o,e[2],Math.floor(s*3)/3*.55));let c=K(n,r);c>.975&&(o=q(o,e[3],.5+.5*Math.sin(i*4+c*80)));let l=Math.floor(n/12),u=Math.floor(r/12);for(let t=-1;t<=0;t++)for(let a=-1;a<=0;a++){let s=l+a,c=u+t,[d,f]=Cr(s,c);if(!(Q(i*.2+K(s+3,c+9))<.55))continue;for(let[t,i,a]of[[s+1,c,.45],[s,c+1,.6]]){if(K(s*3+t,c*5+i)<a)continue;let[l,u]=Cr(t,i);(n+r)%2==0&&Sr(n,r,d,f,l,u)<.6&&(o=q(o,e[2],.7))}let p=Math.abs(n-d)+Math.abs(r-f);p===0?o=Z:p===1&&(n===d||r===f)&&(o=q(e[3],Z,.4))}let d=Math.floor(i*.35),f=Q(i*.35)*300-40,p=(K(d,3)-.5)*80,m=f-(n+r);return Math.abs(n-r-p)<.8&&m>=0&&m<16&&(o=q(o,Z,1-m/16)),a>1.5&&(o=q(o,e[2],.45)),o}function Tr(e,t,n,r,i,a){let o=(n+r)/7,s=(n-r)/7,c=o-Math.floor(o),l=s-Math.floor(s),u=K(Math.floor(o)+40,Math.floor(s)+40),d=Y(e,Math.floor(G(t*.7+.22+(u-.5)*.4)*5+.5)/5);(c<.12||l<.12)&&(d=q(d,e[3],.45));let f=Q((n*.6+r)*.012-i*.3);f<.2&&(d=q(d,xr(f/.2+u*.3+i*.1),.6)),Math.sin(i*2+u*30)>.96&&(d=q(d,Z,.55));let p=Math.floor(n/9),m=Math.floor(r/9),h=K(p+5,m+11);if(h>.8){let e=.5+.5*Math.sin(i*3+h*50);if(e>.6){let t=n-(p*9+4),i=r-(m*9+4),a=e>.88?2:1;(t===0&&Math.abs(i)<=a||i===0&&Math.abs(t)<=a)&&(d=Z)}}return a>1.5&&(d=q(d,xr((n+r)*.03+i*.8),.5)),d}var Er=[1,.82,.36],Dr=[1,.97,.78];function Or(e,t,n,r,i,a){let o=Y(e,Math.floor((t*.78+.12)*6+.5)/6),s=(.5+.5*Math.sin(i*2.2))**4;o=q(o,e[3],.18*s);let c=Math.sin(n*.35+Math.sin(r*.2)*2.2)*Math.sin(r*.35+Math.sin(n*.2)*2.2);Math.abs(c)<.07&&t>.15&&(o=q(o,Q((n-r)*.02-i*.4)<.12?Dr:Er,.7));let l=Math.floor(n/6),u=Math.floor(r+i*10+K(l,4)*40),d=Math.floor(u/12);if(K(l+9,d)>.84){let e=n-(l*6+3),t=u-(d*12+6);e===0&&t===0?o=Z:Math.abs(e)+Math.abs(t)===1&&(o=q(o,Dr,.8))}return a>1.5?o=q(o,Dr,.75):a>.5&&(o=q(o,Er,.35)),o}var kr=(e,t)=>Math.floor(e/2**t)%2;function Ar(e,t,n,r,i,a){let o=Math.floor(t*5+.5)/5,s=Y(e,o*.48+.03);o>.75&&(s=q(s,e[2],.22));let c=Q((Math.sin(n*.23+i*1.9)+Math.sin(r*.29-i*1.4)+Math.sin((n+r)*.16+i*.8))*.6-i*.35);c<.07?s=q(s,e[2],.75):c<.14&&(s=q(s,e[2],.3));let l=Math.floor(n/7),u=Math.floor(r/7),d=K(l+13,u+29);if(d>.74&&t>.08){let t=.5+.5*Math.sin(i*1.7+d*40),a=n-l*7-2,o=r-u*7-2;t>.55&&a>=0&&a<3&&o>=0&&o<3&&(kr(Math.floor(d*4096),o*3+a)===1||a===1&&o===1)&&(s=t>.88?q(e[3],Z,.6):e[3])}let f=(.5+.5*Math.sin(i*2.6))**3;return a>1.5&&(s=q(s,e[2],.2+.4*f)),s}function jr(e,t,n,r,i,a){let o=Y(e,Math.floor((t*.55+.04)*4+.5)/4),s=X(n*.2,r*.2+i*.9),c=X(n*.11+s*1.8,r*.11+i*.7);c>.78?o=q(o,e[3],.45):c>.64&&(o=q(o,e[2],.55));let l=X(n*.3,r*.22+i*4)+.5*X(n*.65+3,r*.5+i*7),u=a>1.5?.8:a>.5?1.1:1.4;l>u+.35?o=e[3]:l>u+.15?o=q(e[2],Z,.2):l>u&&(o=e[2]);let d=Math.floor(n/13),f=Math.floor(r/12),p=K(d+3,f+17);if(p>.8&&t<.7){let t=.5+.5*Math.sin(i*.9+p*60);if(t>.72){let i=n-d*13-2,a=r-f*12-3;(a===0&&(i===1||i===2||i===6||i===7)||a===1&&(i===2||i===6)||a===5&&i>=1&&i<=7||a===4&&(i===0||i===8))&&(o=t>.86?q(e[3],Z,.5):e[3])}}return o}function Mr(e,t,n,r,i,a){let o=Math.floor(t*5+.5)/5,s=q(e[0],q(e[1],Z,.32),o);X(n*.12-i*.5,r*.16)>.62&&(s=q(s,q(e[1],Z,.45),.4));let c=Math.floor(i*3),l=K(c,5)>.3,u=X(Math.floor(n/2)*.32+c*7.31,Math.floor(r/2)*.32+c*3.17),d=Math.abs(u-.5);return l&&d<.03?s=Q(i*3)<.5?Z:e[3]:l&&d<.065&&(s=q(s,e[2],.7)),K(n,r+Math.floor(i*18))>.985&&(s=e[2]),s=q(s,e[2],.35*Q(i*.4)**6),a>1.5&&X(n*.5+Math.floor(i*10)*3.7,r*.5)>.5&&(s=q(e[2],Z,.4)),s}function Nr(e,t,n,r,i,a){let o=Math.floor(t*5+.5)/5,s=q(e[0],e[1],o);o>.75&&(s=q(s,Z,.16));let c=Math.abs(X(n*.11+1.3,r*.11)+.4*X(n*.27+7,r*.27+3)-.7),l=Math.abs(X(n*.09+20,r*.14+9)-.5)*1.2,u=Math.min(c,l),d=Q((n*.7+r)*.016-i*.35),f=.6+.4*Math.sin(i*2+r*.1);u<.022?s=d<.16?q(e[3],Z,.6):e[3]:u<.045?s=e[2]:u<.07&&(s=q(s,e[2],.3*f));let p=K(n,r);return p>.992&&(s=q(s,e[3],.5+.5*Math.sin(i*5+p*70))),a>1.5&&(s=q(s,e[2],.35)),s}function Pr(e,t,n,r,i,a){let o=Y(e,Math.floor((t*.5+.5)*5+.5)/5),s=Math.abs(Math.sin(n*.22+2.2*Math.sin(r*.12+i*.4))+.6*Math.sin(r*.27-n*.08-i*.25));s<.09?o=Q((n-r)*.02-i*.3)<.15?e[2]:q(e[1],[.85,.12,.25],.6):s<.16&&(o=q(o,e[1],.35));let c=Math.floor(n/9),l=Math.floor(r-i*8+K(c,2)*30),u=Math.floor(l/13);if(K(c+5,u)>.72){let t=n-(c*9+3+Math.floor(1.5*Math.sin(u+i)+.5)),r=l-(u*13+5),a=Math.abs(t)+Math.abs(r);a<.5?o=Z:a<1.5&&(o=e[2])}return a>1.5&&(o=q(o,e[2],.45)),o}var Fr=[[.92,.14,.3],[.2,.42,1],[.14,.8,.46],[1,.7,.14],[.68,.28,.98]];function Ir(e,t,n,r,i,a){let o=Math.floor(n/6),s=Math.floor(r/6),c=1e9,l=1e9,u=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=o+t,a=s+e,d=i*6+K(i,a+3)*6,f=a*6+K(i+7,a)*6,p=Math.sqrt((n-d)*(n-d)+(r-f)*(r-f));p<c?(l=c,c=p,u=K(i+11,a+17)):p<l&&(l=p)}let d=Q((n*.8+r)*.012-i*.22);if(t<.2)return Q((n-r)*.05-i*.5)<.1?e[2]:e[0];let f=Math.floor(t*6+.5)/6,p=J(Fr[Math.min(4,Math.floor(u*5))],.36+1.02*f);f>.8&&(p=q(p,Z,.5*(f-.8)/.2+.12));let m=.5+.5*Math.sin(i*1.6+u*40);return p=q(p,J(p,1.35),m*.6),l-c<.55&&(p=q(p,e[2],.75)),d<.2&&(p=q(p,Z,.55*(1-d/.2))),a>1.5&&(p=q(p,e[2],.3)),p}function Lr(e,t,n,r,i,a){let o=Math.floor(t*5+.5)/5,s=t<.2?e[0]:q(e[1],q(e[2],Z,.15),o*o*.9),c=Math.floor(r/4),l=(n+c%2*3)/6,u=Math.floor(l),d=l-u,f=(r-c*4+.5)/4,p=K(u+3,c+11);if(f>.75-Math.abs(d-.5)*.8&&(s=J(s,.84)),p>.5&&t>=.2){let t=(.5+.5*Math.sin(n*.06+r*.09-i*2.4+p*3))**3,a=Math.sqrt((d-.5)*(d-.5)*36+(f-.5)*(f-.5)*16);a<1.05&&(s=q(s,p>.86?e[3]:e[2],.25+.75*t),a<.5&&t>.8&&(s=Z))}return Q(r*.012-i*.12)<.06&&(s=q(s,e[2],.18)),K(n,r+Math.floor(i*3))>.99&&(s=e[2]),a>1.5&&(s=q(s,e[2],.25+.35*(.5+.5*Math.sin(i*2.4))**3)),s}function Rr(e,t,n,r,i,a){let o=Y(e,Math.floor(G(t*1.05+.08-r*.004)*6+.5)/6),s=X(n*.12-i*.4,r*.2)+.5*X(n*.27-i*.7+3,r*.4);return s>.98?o=q(o,e[3],.75):s>.85&&(o=q(o,e[2],.4)),Q((n-r*.6)*.02-i*.3)<.07&&(o=q(o,Z,.7)),a>1.5?o=q(o,e[2],.6):a>.5&&(o=q(o,e[2],.2)),o}function zr(e,t,n,r,i){switch(e){case`ember`:{let e=X(n*.3,r*.25+i*6)+.5*X(n*.7+2,r*.5+i*10);return e<.5?null:e>1?J(t[3],1.1):e>.75?J(t[2],1.2):J(t[1],1.5)}case`verdant`:return(n+r)%3==0?null:K(n,r)>.93?q(t[3],Z,.4):(Math.floor(n/2)+Math.floor(r/2))%2==0?t[2]:q(t[2],t[3],.5);case`tidal`:{let e=X(n*.4+i*1.6,r*.4);return e<.22?null:e>.38?Z:t[3]}case`astral`:{let e=X(n*.5+i*2,r*.5);return K(n,r+Math.floor(i*6))>.9||e>.62?Z:e>.4?t[2]:null}case`prism`:return(n+r+Math.floor(i*8))%4==0?null:xr((n+r)*.03+i*.8);case`divine`:return(n*3+r*7+Math.floor(i*6))%5==0?null:.5+.5*Math.sin(n*.7-r*.4+i*5)>.5?Dr:Er;case`psionic`:{if(K(n,r+Math.floor(i*5))>.93)return Z;let e=Q((n-r)*.125+i*1.5);return e<.3?null:e>.7?t[3]:t[2]}case`spectre`:{let e=X(n*.35,r*.3+i*5);return e<.45?null:e>.72?t[3]:t[2]}case`storm`:{let e=X(n*.5+Math.floor(i*10)*3.7,r*.5);return e<.45?null:e>.62?Z:t[2]}case`kintsugi`:{let e=X(n*.5+i*.8,r*.5);return e<.5?null:e>.66?t[3]:t[2]}case`sakura`:{let e=X(n*.45+i*.5,r*.45-i*.9);return e<.42?null:e>.62?t[3]:t[2]}case`vitral`:return K(n,r+Math.floor(i*4))>.9?Z:Q((n+r)*.1-i*.8)<.2?Fr[Math.floor(Q((n+r)*.025)*5)]:t[2];case`abyss`:return Q((n+r)*.14-i*1.2)<.5?null:K(n,r)>.9?t[3]:t[2];case`dawn`:{let e=X(n*.35+i*.4,r*.35-i*1.8);return e<.4?null:e>.6?t[3]:t[2]}case`relief`:{let e=Q((n+r)*.045-i*.6);return e<.14?Z:e<.45?t[3]:t[2]}case`ukiyo`:return K(Math.floor((n+Math.floor(i*4))/2),Math.floor(r/2))>.4?t[3]:t[1];case`glitch`:{let e=K(Math.floor(r/2)+.5,Math.floor(i*10));return e<.45?null:e>.8?t[3]:t[2]}case`calavera`:{let e=K(Math.floor((n+r+Math.floor(i*3))/2),1.5);return e>.75?null:e>.4?t[2]:Gr}case`synth`:return K(Math.floor(i*12),3)>.93?null:Q(r*.12-i*1.2)<.5?t[1]:t[3];case`geode`:return K(Math.floor(n/2),Math.floor(r/2))<.4?null:K(n,r+Math.floor(i*3))>.9?Z:K(n+7,r)>.5?t[2]:t[3];case`candy`:{if((n+r+Math.floor(i*2))%5==0)return null;let e=K(Math.floor(n/2),Math.floor(r/2));return e>.85?t[1]:e>.72?t[2]:t[3]}case`frost`:return K(n,r+Math.floor(i*3))>.94?Z:K(Math.floor(n/2),7)>.45?K(n,r)>.5?t[3]:t[2]:r%2==0?t[2]:null;case`gothic`:{let e=X(n*.6+Math.floor(i*4)*1.3,r*.6);return e<.42?null:e>.66?t[3]:(n+r)%3==0?t[1]:t[2]}case`circuit`:{let e=Q((n+r)*.125-i*2);return e<.35?null:e>.85?Z:Math.floor((n+r)/8)%2==0?t[3]:t[2]}case`toxic`:{let e=X(n*.4,r*.3-i*1.5);return e<.45?null:e>.68?t[3]:t[2]}default:return null}}function Br(e,t,n,r,i,a,o,s){let c=r>>5,l=r>>3&3,u=(r&7)/7,d=t/255*2-1,f=n/255*2-1,p=Math.sqrt(Math.max(0,1-d*d-f*f)),m=o*1.05,h=Math.cos(m)*.66,g=.52+.2*Math.sin(m*.5),_=.6,v=Math.hypot(h,g,_);h/=v,g/=v,_/=v;let ee=Math.max(0,d*h+f*g+p*_),y=Math.hypot(h,g,_+1),b=Math.max(0,(d*h+f*g+p*(_+1))/y)**20,x=(.2+ee*.62+(l-1)*.14)*(.6+.4*u);x=Math.floor(G(x)*8+.5)/8;let S;if(c<1)S=Y(e[0],x*.78+.06),b>.5&&(S=e[0][3]);else if(c<2){S=Y(e[1],x*.95),b>.45&&(S=q(S,e[1][3],.9));let t=K(i+3.7,a+3.7);t>.95&&Math.sin(o*2.5+t*90)>.1&&(S=e[3][2])}else if(c<3)S=Y(e[2],x*.78+.2+.07*Math.sin(o*2.2+a*.3)),b>.45&&(S=q(S,Z,.75));else if(c<4){let t=x*x*(3-2*x);S=Y(e[3],t*.78+.22*(.5+.5*Math.sin(d*5+f*3+m*2))),b>.35&&(S=q(S,Z,.85))}else S=q(e[4][2],e[4][3],.5+.5*Math.sin(o*4));let C=70-Q(o*.2)*110;return Math.abs(a-C)<1&&c>=1&&c<4&&(S=q(S,e[3][3],.55)),s>1.5&&c>=1&&(S=q(S,e[2][3],.22)),S}function Vr(e,t,n,r,i,a){let o=t<.26?0:t<.56?1:t<.8?2:3,s=e[o],c=Math.floor(r+2*Math.sin(n*.35+i*1.2));return o>0&&o<3&&(c%7+7)%7==0&&(s=e[o+1]),a>1.5&&o>0&&K(Math.floor(n/2)+Math.floor(i*2),Math.floor(r/2))>.55&&(s=e[3]),s}function Hr(e,t,n,r,i,a,o,s){let c=Math.floor(o*8),l=Math.floor(a/3),u=K(l+1.3,c)>.84?Math.round((K(l,c+7)-.5)*10):0,d=s&&s(i+u,a)||[t,n,r],f=s&&s(i+u-1,a),p=s&&s(i+u+1,a),m=[f?f[0]:d[0],d[1],p?p[2]:d[2]];return m=q(m,Y(e,gr(m[0],m[1],m[2])),.45),u!==0&&(m=q(m,u>0?e[3]:e[2],.3)),a%2==0&&(m=J(m,.86)),K(Math.floor(i/4)+9.1,Math.floor(a/4)+Math.floor(o*5)*1.7)>.94&&(m=K(i+c,a)>.5?e[3]:e[0]),m}var Ur=[.24,.84,.82],Wr=[.66,.42,1],Gr=[1,.48,.1];function Kr(e,t,n,r,i,a){let o=t<.2?e[0]:t<.4?q(e[1],e[3],.45):t<.72?J(e[3],.9):e[3],s=o;if(t>=.4){let t=Math.floor(n/7),a=Math.floor(r/7),c=K(t+3,a+7);if(c>.3){let l=t*7+2+Math.floor(c*50)%3,u=a*7+2+Math.floor(c*70)%3,d=Math.abs(n-l),f=d+Math.abs(r-u),p=Math.sin(i*2+c*40)>0,m=Math.floor(c*400)%4,h=m===0?e[1]:m===1?e[2]:m===2?Ur:Wr;f===0?s=p?Z:e[2]:f===1?s=h:f===2&&d===1&&(s=q(h,o,p?.2:.55))}}return a>1.5&&t>=.2&&(s=(n+r)%4<2?e[1]:e[2]),s}function qr(e,t,n,r,i,a){let o=t<.2?e[0]:t<.38?q(e[0],e[1],.55):t<.56?e[1]:t<.74?q(e[1],e[2],.6):t<.9?e[2]:[1,.96,.7];return t>=.56&&Q((r-i*4)/5)<.2&&(o=q(o,e[0],.55)),t>=.2&&t<.38&&Q((n+r*.5+i*3)/8)<.125&&(o=q(o,e[3],.6)),t>.5&&Q((n+r)*.03-i*.4)<.05&&(o=q(e[3],Z,.6)),a>1.5&&t>=.2&&(o=q(o,e[3],.6)),o}var Jr=[.1,.12,.11],Yr=[.44,.49,.45];function Xr(e,t,n,r,i,a){if(t<.15)return e[0];let o=Math.floor(t*4+.5)/4,s=q(Jr,Yr,o),c=Math.floor(n/9),l=Math.floor(r/9),u=1e9,d=1e9,f=0,p=0,m=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=c+t,a=l+e,o=i*9+1+K(i,a+5)*7,s=a*9+1+K(i+3,a)*7,h=Math.sqrt((n-o)*(n-o)+(r-s)*(r-s));h<u?(d=u,u=h,f=K(i+9,a+13),p=o,m=s):h<d&&(d=h)}let h=d-u,g=.5+.5*Math.sin(i*.55+f*37),_=Math.max(0,Math.min(7,(g-.28)*10)),v=.5+.5*Math.sin(i*2+f*20);if(h<_+.9){if(h<.9)s=q(e[1],e[2],v);else if(h<1.9)s=e[1];else if(h<2.8)s=q(e[2],e[3],.25);else if(h<3.6)s=e[3];else{let t=Math.floor((Math.atan2(r-m,n-p)+3.1416)*.955+f*6)%3;s=t<.5?e[2]:t<1.5?q(e[2],e[3],.45):q(e[1],e[2],.6),K(n,r+Math.floor(i*4))>.975&&(s=Z)}s=q(s,J(s,.6),(1-o)*.45)}else h<1.3&&(s=q(s,e[2],.35+.25*v));return a>1.5&&(s=q(s,e[2],.3)),s}var Zr=[[1,.48,.72],[.54,.94,.82],[1,.86,.3],[.72,.56,1],[1,1,1]];function Qr(e,t,n,r,i,a){if(t<.16)return e[0];let o=Math.floor(t*4+.5)/4,s=(n+r)*.12+1.2*Math.sin(r*.12+i*.8)-i*.6,c=Math.floor(Q(s)*3),l=c<.5?e[1]:c<1.5?e[3]:e[2];l=q(l,e[0],(1-o)*.5),o>.7&&(l=q(l,Z,.15)),Q((n-r*.5)*.025-i*.35)<.06&&(l=q(l,Z,.7));let u=Math.floor(n/5),d=Math.floor(r/5),f=K(u+1,d+2);if(f>.68&&Math.sin(i*1.5+f*50)>-.3){let e=n-u*5-1,t=r-d*5-2;(f>.84?e>=0&&e<1&&t>=0&&t<2:e>=0&&e<2&&t>=0&&t<1)&&(l=Zr[Math.floor(f*997)%5])}return a>1.5&&(l=q(l,e[3],.55)),l}function $r(e,t,n,r,i,a){let o=Y(e,Math.floor(t*4+.5)/4*.55+.02);Math.abs(X(n*.1,r*.1)-.5)<.02&&(o=q(o,e[2],.4));let s=X(n*.06+3,r*.06)-(a>1.5?.3:a>.5?.15:0),c=.42+.32*Math.sin(i*.45);if(s<c){let t=1-Math.abs(2*X(n*.17+7,r*.17+1)-1);t>.9?o=e[3]:t>.64&&(n+r)%4<1?o=q(o,e[3],.75):t>.64&&(n-r+400)%4<1&&(o=q(o,e[2],.6)),c-s<.03&&(o=q(e[2],Z,.5))}return K(n,r+Math.floor(i*2))>.99&&(o=Z),a>1.5&&(o=q(o,e[3],.45)),o}function ei(e,t,n,r,i,a){let o=Y(e,Math.floor(t*4+.5)/4*.62+.02);if(Q(n*.03+Math.sin(r*.05)*.3-i*.1)<.1&&(o=q(o,e[2],.25)),t>=.4){let t=n%8-4,a=r%11,s=Math.abs(t),c=a<=5?Math.abs(Math.sqrt((s+2)*(s+2)+(a-5)*(a-5))-6)<.6:s>=4,l=Math.abs(t)+Math.abs(a-7)===1;if(c||l){let t=.5+.5*Math.sin(n*.05+r*.09-i*1.2);o=q(o,t>.85?q(e[2],e[3],.4):q(J(e[1],1.3),e[2],t),.55)}}o=q(o,e[2],.1*G(1-r*.02));let s=Math.floor(r/14);if(K(s,9)>.4){let t=n-(Math.floor(Q(i*.12+K(s,3))*96)-16),a=r-(s*14+5);t>=0&&t<5&&a>=0&&a<3&&(Math.floor(i*6)%2==0?a<1?t<1||t>=4:a<2||t>=1&&t<2||t>=3&&t<4:a<1?t>=2&&t<3:a<2||t<1||t>=4)&&(o=e[0])}return a>1.5&&(o=q(o,e[2],.35)),o}function ti(e,t,n,r,i,a){if(t<.15)return e[0];let o=Math.floor(t*4+.5)/4,s=q(e[0],q(e[1],Z,.15),o),c=Math.floor(n/6),l=Math.floor(r/6),u=n-c*6,d=r-l*6,f=K(c+4,l+8),p=d<1&&K(c,l+21)>.35,m=u>=3&&u<4&&K(c+17,l)>.4,h=f>.8&&Math.abs(u-d)<.5,g=Q(i*.33)**8;if(f>.93)u>=1&&u<5&&d>=1&&d<5&&(s=(u<2||u>=4)&&r%2==0?e[2]:q(e[0],e[1],.4));else if(p||m||h){s=q(q(e[2],e[1],.4),e[2],o*.6+g*.4);let t=Q((n+r)*.05-i*.9+f);t<.03?s=Z:t<.09&&(s=e[3])}return u<2&&d<2&&K(c+2,l+30)>.7&&(s=q(e[2],Z,.3)),Math.abs(r-Q(i*.3)*80)<1&&(s=q(s,e[3],.5)),a>1.5&&(s=q(s,e[3],.35)),s}var ni=[.6,.4,.8];function ri(e,t,n,r,i,a){let o=Math.floor(t*5+.5)/5,s=q(e[0],e[1],o);o>.75&&(s=q(s,ni,.35));let c=1-Math.abs(2*X(n*.16+i*.05,r*.16)-1),l=.5+.5*Math.sin(i*2.5-(n+r)*.06);c>.95?s=q(e[2],e[3],l*.6):c>.88&&(s=q(s,e[2],.5*l+.2));let u=Math.floor(n/8),d=Math.floor(r/8),f=K(u+6,d+2);if(f>.74&&t>=.15){let t=Q(i*.5+f*7),a=n-u*8-4,o=r-d*8-4,c=Math.sqrt(a*a+o*o);Math.abs(c-t*3.2)<.6&&(s=t>.88?e[3]:e[2])}let p=Math.floor(n/5),m=K(p,4),h=n-p*5;if(m>.6&&h>=2&&h<3){let t=Q(i*.25+m*3)*70;r<t&&r>=t-1?s=e[3]:r<t&&r>t-6&&(s=e[2])}return a>1.5&&(s=q(s,e[2],.25)),s}var ii=e=>e===`ember`||e===`verdant`||e===`tidal`||e===`astral`||e===`prism`||e===`divine`||e===`psionic`||e===`spectre`||e===`storm`||e===`kintsugi`||e===`sakura`||e===`vitral`||e===`abyss`||e===`dawn`||e===`relief`||e===`ukiyo`||e===`glitch`||e===`calavera`||e===`synth`||e===`geode`||e===`candy`||e===`frost`||e===`gothic`||e===`circuit`||e===`toxic`;function ai(e,t,n,r,i,a,o,s,c=0,l){let u=gr(n,r,i);switch(e){case`gb`:return _r(t,u,4);case`magma`:{let e=Y(t,u*.85),n=K(Math.floor(a/2),Math.floor(o/2)),r=.75+.25*Math.sin(s*3+o*.25);return u>.62&&(e=q(e,J(t[3],1.25),(u-.62)*2.2*r)),n>.94&&(e=J(t[2],1.5*r)),e}case`crystal`:{let e=Y(t,u*.6+.4);hr((a+o)*.035-s*.45)<.07&&(e=q(e,[1,1,1],.7));let n=K(a,o);return n>.985&&(e=q(e,[1,1,1],.5+.5*Math.sin(s*5+n*40))),e}case`metal`:{let e=Y(t,u**.9);return hr((a-o*.5)*.028-s*.35)<.09&&(e=q(e,t[3],.85)),e}case`holo`:{let e=u*1.4+(a+o)*.012+s*.3,n=[.6+.4*Math.cos(6.2832*e),.6+.4*Math.cos(6.2832*(e+.33)),.6+.4*Math.cos(6.2832*(e+.66))],r=q(Y(t,u),n,.5);return o%3==0?J(r,.86):r}case`shadow`:return Y(t,u*.62);case`galaxy`:{let e=Y(t,u*.72);e=q(e,t[2],.18*(.5+.5*Math.sin(a*.06+o*.04+s*.4)));let n=K(a,o);return n>.972&&(e=q(e,[1,1,1],.55+.45*Math.sin(s*4+n*60))),e}case`neon`:return u<.33?t[0]:u<.68?t[1]:t[2];case`stone`:return J(Y(t,u),.84+.16*K(a,o));case`ink`:return u<.28?t[0]:u<.55?t[1]:t[2];case`flame`:{let e=Y(t,u),n=.5+.5*Math.sin(o*.45+s*9+a*.21);return q(e,t[3],.22*n*u)}case`aurora`:{let e=Y(t,u*.8),n=Math.max(0,Math.sin(o*.12-s*1.5+Math.sin(a*.08)*2));return q(e,t[2],.55*n*n*n)}case`ember`:return vr(t,u,a,o,s,c);case`verdant`:return yr(t,u,a,o,s);case`tidal`:return br(t,u,a,o,s,c);case`astral`:return wr(t,u,a,o,s,c);case`prism`:return Tr(t,u,a,o,s,c);case`divine`:return Or(t,u,a,o,s,c);case`psionic`:return Ar(t,u,a,o,s,c);case`spectre`:return jr(t,u,a,o,s,c);case`storm`:return Mr(t,u,a,o,s,c);case`kintsugi`:return Nr(t,u,a,o,s,c);case`sakura`:return Pr(t,u,a,o,s,c);case`vitral`:return Ir(t,u,a,o,s,c);case`abyss`:return Lr(t,u,a,o,s,c);case`dawn`:return Rr(t,u,a,o,s,c);case`relief`:return Y(t,u);case`ukiyo`:return Vr(t,u,a,o,s,c);case`glitch`:return Hr(t,n,r,i,a,o,s,l);case`calavera`:return Kr(t,u,a,o,s,c);case`synth`:return qr(t,u,a,o,s,c);case`geode`:return Xr(t,u,a,o,s,c);case`candy`:return Qr(t,u,a,o,s,c);case`frost`:return $r(t,u,a,o,s,c);case`gothic`:return ei(t,u,a,o,s,c);case`circuit`:return ti(t,u,a,o,s,c);case`toxic`:return ri(t,u,a,o,s,c)}}function oi(e,t){switch(e){case`shadow`:return{c:t[3],glow:!0};case`neon`:return{c:t[2],glow:!0};case`flame`:return{c:t[2],glow:!0};case`ember`:case`verdant`:case`tidal`:case`astral`:case`prism`:case`divine`:case`psionic`:case`spectre`:case`storm`:case`kintsugi`:case`sakura`:case`vitral`:case`abyss`:case`dawn`:case`relief`:case`ukiyo`:case`glitch`:case`calavera`:case`synth`:case`geode`:case`candy`:case`frost`:case`gothic`:case`circuit`:case`toxic`:return{c:t[2],glow:!0};case`ink`:return{c:t[0],glow:!1};default:return null}}function si(e,t,n,r=0,i){let{data:a,width:o,height:s}=e;if(t===`relief`&&!i)return;let c=i?i.mats.map(e=>e.map(mr)):null,l=i?.aux,u=c?c[0]:n.map(mr),d=t===`glitch`?a.slice():null,f=d?(e,t)=>{if(e<0||t<0||e>=o||t>=s)return null;let n=(t*o+e)*4;return d[n+3]>=128?[d[n]/255,d[n+1]/255,d[n+2]/255]:null}:void 0,p=new Uint8Array(o*s);for(let e=0;e<o*s;e++)p[e]=+(a[e*4+3]>=128);let m=oi(t,u),h=(e,t)=>e>=0&&t>=0&&e<o&&t<s&&p[t*o+e]===1,g=ii(t);for(let e=0;e<s;e++)for(let n=0;n<o;n++){let i=e*o+n,d=i*4;if(p[i]){let i=g?!h(n-1,e)||!h(n+1,e)||!h(n,e-1)||!h(n,e+1)?2:+(!h(n-2,e)||!h(n+2,e)||!h(n,e-2)||!h(n,e+2)):0,o=c&&l?Br(c,l[d],l[d+1],l[d+2],n,e,r,i):ai(t,u,a[d]/255,a[d+1]/255,a[d+2]/255,n,e,r,i,f);a[d]=Math.round(G(o[0])*255),a[d+1]=Math.round(G(o[1])*255),a[d+2]=Math.round(G(o[2])*255)}else if(g&&(n>0&&p[i-1]||n<o-1&&p[i+1]||e>0&&p[i-o]||e<s-1&&p[i+o])){let i=zr(t,u,n,e,r);i&&(a[d]=Math.round(G(i[0])*255),a[d+1]=Math.round(G(i[1])*255),a[d+2]=Math.round(G(i[2])*255),a[d+3]=255)}else m&&(n>0&&p[i-1]||n<o-1&&p[i+1]||e>0&&p[i-o]||e<s-1&&p[i+o])&&(a[d]=Math.round(m.c[0]*255),a[d+1]=Math.round(m.c[1]*255),a[d+2]=Math.round(m.c[2]*255),a[d+3]=255)}}function ci(e,t,n,r){if(r>.98)return li(e,t,n);let i=Math.max(e,t,n),a=(i-Math.min(e,t,n))/Math.max(i,1e-6),o=Math.min(1,Math.max(0,(a-.22)/.28)),s=1-o*o*(3-2*o);if(s<=0)return[e,t,n];let c=(e,t,n)=>.299*e+.587*t+.114*n,l=c(e,t,n),u=r*6,d=e=>Math.min(1,Math.max(0,Math.abs((u+e)%6-3)-1)),f=[d(0),d(4),d(2)],p=c(f[0],f[1],f[2]),m=[f[0]-p,f[1]-p,f[2]-p],h=Math.min(1,Math.max(0,(l-.65)/.35)),g=l*(1-.22*h*h*(3-2*h)),_=1/0;for(let e of m)e>1e-6?_=Math.min(_,(1-g)/e):e<-1e-6&&(_=Math.min(_,g/-e));let v=(e,t)=>e+(G(g+.6*_*t)-e)*s;return[v(e,m[0]),v(t,m[1]),v(n,m[2])]}function li(e,t,n){let r=Math.max(e,t,n),i=Math.min(e,t,n),a=r-i;if(a/Math.max(r,1e-6)<.18)return[e,t,n];let o=r===e?((t-n)/a%6+6)%6:r===t?(n-e)/a+2:(e-t)/a+4,s=Math.min(1,Math.max(0,(o-.55)/.23)),c=o>3.5?0:s*s*(3-2*s),l=(e,t)=>Math.min(1,Math.max(0,Math.abs((e+t)%6-3)-1)),u=e=>i+(l(5.45,e)+(l(2.95,e)-l(5.45,e))*c)*a;return[u(0),u(4),u(2)]}function ui(e,t){let n=e.data;for(let e=0;e<n.length;e+=4){if(n[e+3]===0)continue;let r=ci(n[e]/255,n[e+1]/255,n[e+2]/255,t);n[e]=Math.round(r[0]*255),n[e+1]=Math.round(r[1]*255),n[e+2]=Math.round(r[2]*255)}}var di=new Map,fi=new Set,pi=/^(Sun|Spin\w*|Wing[LR]|Relic\d|Seal)$/;function mi(e){e.updateMatrixWorld(!0);let t=new C().copy(e.matrixWorld).invert(),n=[],r=e=>{for(let i of e.children){if(pi.test(i.name))continue;let e=i;if(e.isMesh){let r=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();r.applyMatrix4(new C().multiplyMatrices(t,e.matrixWorld));let i=e.material,a=r.attributes.position.count,o=new Float32Array(a*3),s=new Float32Array(a),c=+!!i.name.startsWith(`Glow`);for(let e=0;e<a;e++)o[e*3]=i.color.r,o[e*3+1]=i.color.g,o[e*3+2]=i.color.b,s[e]=c;for(let e of Object.keys(r.attributes))e!==`position`&&r.deleteAttribute(e);r.setAttribute(`color`,new re(o,3)),r.setAttribute(`glow`,new re(s,1)),n.push(r)}r(i)}};return r(e),n.length?T(n):null}function hi(e){if(fi.has(e.key))return;fi.add(e.key);let t=new ae().loadAsync(m(`models/mythic_${e.key}.glb`)),n=fetch(m(`mythic/${e.key}/rig.json`)).then(e=>e.json());Promise.all([t,n]).then(([t,n])=>{let r=[];t.scene.updateMatrixWorld(!0),t.scene.traverse(e=>{if(!pi.test(e.name))return;let t=mi(e),n=e.parent;for(;n&&!pi.test(n.name);)n=n.parent;r.push({name:e.name,geo:t??new le,pos:n?e.position.clone():new _,parent:n?n.name:null})}),di.set(e.key,{parts:r,rig:n})}).catch(()=>{di.set(e.key,null),setTimeout(()=>fi.delete(e.key),8e3)})}var gi=`
attribute float glow;
varying vec3 vView; varying vec3 vCol; varying float vGlow; varying float vFogDepth;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  vView = mv.xyz; vCol = color; vGlow = glow; vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,_i=`
uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar; uniform vec3 uLight; uniform float uTime; uniform float uFade;
varying vec3 vView; varying vec3 vCol; varying float vGlow; varying float vFogDepth;
void main(){
  // Flat faces in three tones, like the world's props; the parts that glow keep their own light.
  vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
  float d = dot(n, normalize(vec3(-.35, .75, .55)));
  vec3 c = vCol * (d > .5 ? 1.25 : d > .05 ? 1. : .64);
  if (pow(max(0., dot(n, normalize(vec3(-.35, .75, 1.55)))), 26.) > .5) c = mix(c, vec3(1.), .65);
  c *= uLight;
  if (vGlow > .5) c = vCol * (1.55 + .3 * sin(uTime * 3.2));
  c = mix(c, uFogColor, smoothstep(uFogNear, uFogFar, vFogDepth));
  gl_FragColor = vec4(c, uFade);
}`,vi=new _,yi=new _,bi=new _,xi=new _,Si=new _,Ci=new _(0,1,0),wi=new se,Ti=class{constructor(e,t){o(this,`scene`,void 0),o(this,`shared`,void 0),o(this,`worn`,new Map),o(this,`frame`,0),o(this,`cam`,null),this.scene=e,this.shared=t}begin(e){this.cam=e,this.frame++}material(e){let t=this.shared;return new ne({vertexShader:gi,fragmentShader:_i,vertexColors:!0,transparent:!0,side:2,uniforms:{uFogColor:t.uFogColor,uFogNear:t.uFogNear,uFogFar:t.uFogFar,uLight:t.uLight,uTime:t.uTime,uFade:{value:1}},...e?{depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}:{}})}build(e){let t=new ue,n=new Map,r=this.material(!1),i=this.material(!0);for(let t of e.parts){let e=new te(t.geo,t.name===`Seal`?i:r);e.name=t.name,e.frustumCulled=!1,e.position.copy(t.pos),e.renderOrder=t.name===`Seal`?0:2,n.set(t.name,e)}for(let r of e.parts)(r.parent?n.get(r.parent):t).add(n.get(r.name));let a=new ue,o=n.get(`Sun`);return o&&(t.remove(o),a.add(o),t.add(a)),this.scene.add(t),{root:t,sun:a,seal:n.get(`Seal`)??null,relics:[0,1,2].map(e=>n.get(`Relic`+e)).filter(e=>!!e),byName:n,seen:this.frame,born:performance.now(),first:!0,mat:r,sealMat:i}}draw(e,t,n,r,i,a,o,s,c,l,u=!1,d){let f=this.cam;if(!f||!r.ready||!r.last.a||!t.species.includes(n))return;let p=di.get(t.key);if(p===void 0){hi(t);return}if(!p||!r.reliefReady())return;let m=this.worn.get(e);m||(m=this.build(p),this.worn.set(e,m)),m.seen=this.frame,m.root.visible=!0;let h=(performance.now()-m.born)/1e3;f.matrixWorld.extractBasis(vi,yi,bi),yi.lerpVectors(Ci,yi,.35).normalize();let g=r.last,_=g.a,v=g.px,ee=p.rig[String(n)],y=ee?.[i]??ee?.walk,b=(g.row*_.n+g.f)*5,x=!!y&&b+4<y.length,S=x?y[b]:0,C=x?y[b+2]:0,te=x?y[b+3]:0,ne=x?y[b+4]:-_.fh/4,re=(e,t,n)=>n.set(a,g.y,o).addScaledVector(vi,e*v).addScaledVector(yi,(_.fh/2-t)*v),w=Math.max(.55,r.bodyWidth(c)),T=Math.min(1,h*2.5);m.mat.uniforms.uFade.value=T,m.sealMat.uniforms.uFade.value=T*.9;let ie=w*.5;re(S+(C-S)*.4,ne,xi).addScaledVector(yi,ie*.62+Math.sin(h*2.1)*.05),m.first?m.sun.position.copy(xi):m.sun.position.lerp(xi,1-Math.exp(-l*16)),m.sun.quaternion.copy(f.quaternion),m.sun.scale.setScalar(ie*(.9+.1*T));let ae=m.byName.get(`SpinRing`),oe=m.byName.get(`SpinRays`),E=m.byName.get(`WingL`),se=m.byName.get(`WingR`);ae&&(ae.rotation.z=h*.9),oe&&(oe.rotation.z=-h*.4);let ce=Math.sin(h*2.6)*.2+.06;E&&(E.rotation.z=-ce),se&&(se.rotation.z=ce),re(C,te,Si);let le=w*.66+.3;if(m.relics.forEach((e,t)=>{e.visible=!u;let n=h*1.15+t*Math.PI*2/m.relics.length;xi.set(Si.x+Math.cos(n)*le,Si.y+Math.sin(n+.6)*le*.16+Math.sin(h*1.9+t*2)*.07,Si.z+Math.sin(n)*le),m.first?e.position.copy(xi):e.position.lerp(xi,1-Math.exp(-l*12)),e.rotation.set(0,h*1.8+t,Math.sin(h*1.3+t)*.18),e.scale.setScalar(w*.5)}),m.seal){m.seal.visible=!u,m.seal.position.set(a,s+.07,o);let e=.7,t=d?(d.surface(a+e,o)-d.surface(a-e,o))/(2*e):0,n=d?(d.surface(a,o+e)-d.surface(a,o-e))/(2*e):0;xi.set(-t,1,-n).normalize(),m.seal.quaternion.setFromUnitVectors(Ci,xi).multiply(wi.setFromAxisAngle(Ci,h*.45)),m.seal.scale.setScalar(w*.78*(1+.03*Math.sin(h*2.4)))}m.first=!1}end(){for(let[e,t]of this.worn)t.seen!==this.frame&&(t.root.visible=!1,t.first=!0,this.frame-t.seen>600&&(this.free(t),this.worn.delete(e)))}free(e){this.scene.remove(e.root),e.mat.dispose(),e.sealMat.dispose()}clear(){for(let e of this.worn.values())this.free(e);this.worn.clear()}},Ei=pr.relief,Di=.074,Oi=.04,ki=4,Ai=12e3,ji=45e3,Mi=new Map,Ni=[],Pi=[],Fi=new Map,Ii=new Map;function Li(){for(let e of[...Ii.values()])e()}var Ri=0;function zi(e,t=!1,n=``){let r=()=>{n&&Fi.delete(n),Ri++;let t=!1;e(()=>{t||(t=!0,Ri--,(Ni.shift()??Pi.shift())?.())})};Ri<ki&&!(t&&Ni.length)?r():t?(Pi.push(r),Fi.set(n,r)):Ni.push(r)}function Bi(e,t=!1){let a=Mi.get(e);if(a){let n=t?void 0:Fi.get(e);return n&&(Fi.delete(e),Pi.splice(Pi.indexOf(n),1),Ni.push(n)),a}return a=new Promise(a=>{let o=0,s=!1,c=0,l=t=>zi(t=>{if(s){t();return}let u=new Image,d=!1,f=setTimeout(t,Ai),p=setTimeout(()=>{!d&&!s&&l(!1)},ji);u.onload=()=>{!u.naturalWidth||!u.naturalHeight?u.onerror?.(new Event(`error`)):(d=!0,clearTimeout(f),clearTimeout(p),t(),s||(s=!0,clearTimeout(c),Ii.delete(e),n(e),a(u)))},u.onerror=()=>{d=!0,clearTimeout(f),clearTimeout(p),t(),!s&&(r(e,()=>{clearTimeout(c),l(!1)}),clearTimeout(c),c=window.setTimeout(()=>l(!1),i(o-1)))},u.src=o?`${e}&r=${o}`:e,o++},t,t?e:``);Ii.set(e,()=>{s||(clearTimeout(c),l(!1))}),l(t)}),Mi.set(e,a),a}var Vi=256,Hi=new Uint8Array(4*Vi*4),Ui=new h(Hi,4,Vi,w);Ui.magFilter=E,Ui.minFilter=E,Ui.generateMipmaps=!1,Ui.needsUpdate=!0;var Wi={value:Ui},Gi=new Map,Ki=new Map;function qi(e){let t=e.map(e=>e.join(`,`)).join(`|`),n=Ki.get(t);if(n!==void 0)return n;n=Math.max(0,Math.min(Vi-e.length,Gi.size));let r=n;return e.forEach((e,n)=>{Gi.set(t+`#`+n,r+n),Xi(r+n,e)}),Ui.needsUpdate=!0,Ki.set(t,n),n}var Ji=new h(new Uint8Array([128,128,0,255]),1,1,w);Ji.needsUpdate=!0;function Yi(e){let t=e.join(`,`),n=Gi.get(t);return n!==void 0||(n=Math.min(255,Gi.size),Gi.size>=Vi)||(Gi.set(t,n),Xi(n,e),Ui.needsUpdate=!0),n}function Xi(e,t){for(let n=0;n<4;n++){let r=t[n]??`#000000`;Hi.set([parseInt(r.slice(1,3),16),parseInt(r.slice(3,5),16),parseInt(r.slice(5,7),16),255],(e*4+n)*4)}}var Zi=`
attribute vec3 iPos; attribute vec2 iSize; attribute vec4 iUV; attribute vec4 iFx; attribute vec4 iTint; attribute vec2 iLook;
uniform float uLean; uniform vec2 uTexel;
varying vec2 vUv; varying vec4 vFx; varying vec4 vTint; varying float vFogDepth; varying vec4 vRect; varying vec2 vLocal; varying vec2 vLook;
void main(){
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 up = normalize(mix(vec3(0.,1.,0.), camUp, uLean));
  // iFx.w = squash (-1..1): positive = squash wide/short.
  float sq = iFx.w;
  vec2 size = iSize * vec2(1. + sq*0.35, 1. - sq*0.3);
  vec3 world = iPos + right * (position.x * size.x) + up * (position.y * size.y);
  vec4 mv = viewMatrix * vec4(world, 1.);
  // Nudge toward the camera so sprites do not clip into terrain slopes.
  mv.z += 0.25 + iSize.y * 0.05; // big sprites (bosses) need more, or uneven ground cuts their feet
  gl_Position = projectionMatrix * mv;
  vUv = vec2(mix(iUV.x, iUV.z, uv.x), mix(iUV.y, iUV.w, uv.y));
  vRect = vec4(min(iUV.x,iUV.z), min(iUV.y,iUV.w), max(iUV.x,iUV.z), max(iUV.y,iUV.w));
  vLocal = uv;
  vFx = iFx; vTint = iTint; vFogDepth = -mv.z; vLook = iLook;
}`,Qi=`
uniform sampler2D map; uniform vec2 uTexel; uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar; uniform vec3 uLight; uniform float uTime; uniform sampler2D uLookPal; uniform sampler2D uAux;
varying vec2 vUv; varying vec4 vFx; varying vec4 vTint; varying float vFogDepth; varying vec4 vRect; varying vec2 vLocal; varying vec2 vLook;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
vec3 hueShift(vec3 c, float a){ const vec3 k = vec3(0.57735); float ca = cos(a); return c*ca + cross(k, c)*sin(a) + k*dot(k, c)*(1. - ca); }
// Tinte variocolor (SHINY_TINT): a grey or pastel pixel keeps its luminance and shading but takes the species' hue, the coloured ones stay.
// Same recipe as shinyTintRgb (render/lookfx.ts) for the 2D views. c is sRGB, h in radians.
// The two-colour shiny (h above 6.2, SHINY_DUO): the yellows go turquoise and the oranges pink, keeping brightness; greys and blacks stay.
vec3 shinyDuo(vec3 c){
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), d = mx - mn;
  if (d / max(mx, 1e-6) < .18) return c;
  float s = mx == c.r ? mod((c.g - c.b) / d, 6.) : mx == c.g ? (c.b - c.r) / d + 2. : (c.r - c.g) / d + 4.;
  float k = s > 3.5 ? 0. : smoothstep(.55, .78, s);
  vec3 pink = clamp(abs(mod(5.45 + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.), teal = clamp(abs(mod(2.95 + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  return mn + mix(pink, teal, k) * d;
}
vec3 shinyTint(vec3 c, float h){
  if (h > 6.2) return shinyDuo(c);
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  float sat = (mx - mn) / max(mx, 1e-6);
  float w = 1. - smoothstep(.22, .5, sat);
  if (w <= 0.) return c;
  const vec3 lw = vec3(.299, .587, .114);
  float l = dot(c, lw);
  vec3 t = clamp(abs(mod(h * 0.95493 + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  vec3 dT = t - dot(t, lw);
  float lp = l * (1. - .22 * smoothstep(.65, 1., l));
  float k = 1e9;
  for (int i = 0; i < 3; i++) { float d = dT[i]; if (d > 1e-6) k = min(k, (1. - lp) / d); else if (d < -1e-6) k = min(k, lp / -d); }
  vec3 o = clamp(lp + .6 * k * dT, 0., 1.);
  return mix(c, o, w);
}
float alphaAt(vec2 uv){ if(uv.x<vRect.x||uv.y<vRect.y||uv.x>vRect.z||uv.y>vRect.w) return 0.; return texture2D(map, uv).a; }
// Aspectos de Maestría (meta/looks.ts): the same per-pixel recipes as render/lookfx.ts (shadeLook, lookOutline), on sRGB values.
// vLook.x = style (LOOK_STYLE_INDEX, 0 = none), vLook.y = row of the palette texture (lookPalRow).
vec3 lkRamp(vec3 p0, vec3 p1, vec3 p2, vec3 p3, float l){
  float s = clamp(l, 0., 1.) * 3.;
  if (s < 1.) return mix(p0, p1, s);
  if (s < 2.) return mix(p1, p2, s - 1.);
  return mix(p2, p3, min(s - 2., 1.));
}
// The Tesoros' grand prizes (redone 2026-10-24): the same recipes as shadeEmber / shadeVerdant / shadeTidal / lookRim in render/lookfx.ts.
// ed = distance to the contour: 2 the outermost opaque pixel, 1 the ring behind it, 0 inside.
float vn(vec2 p){ vec2 i = floor(p), f = p - i, u = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y); }
float fr(float v){ return v - floor(v); }
#ifndef SAFE_LOOKS
vec3 lkEmber(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime;
  float lq = floor(l * 5. + .5) / 5.;
  vec3 o = lkRamp(p0, p1, p2, p3, lq * .62 + .04);
  if (lq > .75) o = mix(o, p2, .4);
  float n1 = vn(vec2(xy.x * .15 + 3.1, xy.y * .15)), n2 = vn(vec2(xy.x * .31 + 9.7, xy.y * .31 + t * .1));
  float d = abs(n1 + n2 * .35 - .675);
  float pl = .5 + .5 * sin(t * 3. - (xy.x + xy.y) * .09 + n2 * 5.);
  if (d < .03) o = pl > .7 ? p3 * 1.1 : p2 * 1.25;
  else if (d < .06) o = mix(o, p2, .55 * pl);
  float heat = vn(vec2(xy.x * .28, xy.y * .2 + t * 5.)) + .5 * vn(vec2(xy.x * .6 + 5., xy.y * .45 + t * 9.));
  float thr = ed > 1.5 ? .82 : ed > .5 ? 1.12 : 1.36;
  if (heat > thr + .35) o = p3 * 1.1; else if (heat > thr + .15) o = p2 * 1.2; else if (heat > thr) o = p1 * 1.3;
  if (hash(vec2(floor(xy.x / 2.), floor((xy.y + t * 26.) / 2.))) > .985 && l > .1) o = p3 * 1.1;
  return o;
}
vec3 lkVerdant(float l, vec2 xy, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime;
  float row = floor(xy.y / 5.);
  float px = (xy.x + mod(row, 2.) * 3.) / 6.;
  float cx = floor(px);
  float fx = px - cx, fy = (xy.y - row * 5. + .5) / 5.;
  float id = hash(vec2(cx, row));
  bool inLeaf = abs(fx - .5) * 2. + abs(fy - .5) * 2. < .95;
  float tq = floor(clamp(l * .95 + (id - .5) * .22, 0., 1.) * 5. + .5) / 5.;
  vec3 o;
  if (inLeaf) o = lkRamp(p0, p1, p2, p3, min(1., tq * .9 + .05 + (abs(fx - .5) < .09 ? .14 : 0.)));
  else o = lkRamp(p0, p1, p2, p3, l * .5);
  if (inLeaf && id > .4 && sin((xy.x * .5 - xy.y * .8) * .1 - t * .7) > .84) o = p3;
  float vx = xy.x + 4. * sin(xy.y * .14 + t * .8), vf = fr(vx / 18.), dv = abs(vf - .5) * 18.;
  if (dv < .6) o = mix(p1, p2, .5);
  else if (dv < 1.1) o = mix(o, p0, .7);
  else if (dv < 3. && mod(xy.y, 9.) < 2. && ((vf > .5) == (mod(floor(xy.y / 9.), 2.) < .5))) o = p2;
  float fcx = floor(xy.x / 11.), fcy = floor(xy.y / 11.), hh = hash(vec2(fcx + 7., fcy + 3.));
  if (hh > .8) {
    float ox = fcx * 11. + 3. + mod(floor(hh * 50.), 5.), oy = fcy * 11. + 3. + mod(floor(hh * 70.), 5.);
    float ph = .5 + .5 * sin(t * 1.1 + hh * 40.), dx = xy.x - ox, dy = xy.y - oy, md = abs(dx) + abs(dy);
    if (md < .5) o = ph > .2 ? vec3(1., .88, .3) : p3;
    else if (md <= ph * 3.3 && ph > .2) o = mod(abs(dx + dy), 2.) < .5 ? vec3(1., .7, .88) : vec3(1., .93, .97);
  }
  if (hash(vec2(floor(xy.x / 2.) + 11., floor((xy.y + t * 9.) / 2.))) > .985) o = mix(p3, vec3(1.), .5);
  return o;
}
vec3 lkTidal(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  vec3 o = lkRamp(p0, p1, p2, p3, l * .7 + .12);
  o = mix(o, p1, clamp(y * .006, 0., 1.) * .25);
  float r1 = 1. - abs(2. * vn(vec2(x * .09 + t * .35, y * .09 + t * .2)) - 1.);
  float r2 = 1. - abs(2. * vn(vec2(x * .13 - t * .28 + 20., y * .13 + t * .22 + 7.)) - 1.);
  float cau = r1 * r2;
  if (cau > .72) o = mix(o, vec3(1.), .75); else if (cau > .55) o = mix(o, p3, .55);
  if (l > .35 && fr((x + y * .7) * .028 - t * .22) < .03) o = vec3(1.);
  float yw = y + 2. * sin(x * .22 + t * 2.2);
  if (fr(yw * .02 - t * .18) < .045) o = mix(o, p3, .65);
  float yy = floor(y + floor(t * 14.) + hash(vec2(floor(x / 7.), 7.)) * 40.);
  float bx = floor(x / 7.), by = floor(yy / 15.), hb = hash(vec2(bx + 2., by));
  if (hb > .86) {
    float dx = x - (bx * 7. + 3. + floor(sin(yy * .3 + hb * 6.) + .5)), dy = yy - (by * 15. + 7.), d = sqrt(dx * dx + dy * dy);
    if (abs(dx + 1.) < .5 && abs(dy + 1.) < .5) o = vec3(1.);
    else if (abs(d - 2.1) < .55) o = mix(o, vec3(1.), .8);
    else if (d < 1.6) o = mix(o, p3, .25);
  }
  float foam = vn(vec2(x * .35 + t * 1.2, y * .35 - t * .4));
  if (ed > 1.5) { if (foam > .4) o = vec3(1.); } else if (ed > .5 && foam > .62) o = mix(o, p3, .8);
  return o;
}
// The Aspectos Legendarios (2026-11-02): the same recipes as shadeAstral / shadePrism / shadeDivine / lookRim in render/lookfx.ts.
vec3 lkRainbow(float h){ return .6 + .4 * cos(6.2832 * (h + vec3(0., .33, .66))); }
float lkSeg(vec2 p, vec2 a, vec2 b){ vec2 v = b - a; float k = clamp(dot(p - a, v) / max(1e-6, dot(v, v)), 0., 1.); return length(p - a - v * k); }
vec2 lkStar(vec2 c){ return vec2(c.x * 12. + 2. + floor(hash(vec2(c.x, c.y + 31.)) * 8.), c.y * 12. + 2. + floor(hash(vec2(c.x + 17., c.y)) * 8.)); }
vec3 lkAstral(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  vec3 o = lkRamp(p0, p1, p2, p3, floor((l * .6 + .04) * 6. + .5) / 6.);
  float n = vn(vec2(x * .07 + t * .15, y * .07 - t * .05)) + .5 * vn(vec2(x * .15 - t * .1 + 4., y * .15 + 2.));
  float k = clamp((n - .75) * 1.8, 0., 1.);
  if (k > 0.) o = mix(o, p2, floor(k * 3.) / 3. * .55);
  float s = hash(xy);
  if (s > .975) o = mix(o, p3, .5 + .5 * sin(t * 4. + s * 80.));
  vec2 cc = floor(xy / 12.);
  for (int j = 0; j < 4; j++) {
    vec2 a = cc - vec2(j == 0 || j == 2 ? 1. : 0., j < 2 ? 1. : 0.);
    vec2 sp = lkStar(a);
    if (fr(t * .2 + hash(a + vec2(3., 9.))) >= .55) continue;
    vec2 b1 = a + vec2(1., 0.), b2 = a + vec2(0., 1.);
    bool dot2 = mod(x + y, 2.) < .5;
    if (dot2 && hash(vec2(a.x * 3. + b1.x, a.y * 5. + b1.y)) >= .45 && lkSeg(xy, sp, lkStar(b1)) < .6) o = mix(o, p2, .7);
    if (dot2 && hash(vec2(a.x * 3. + b2.x, a.y * 5. + b2.y)) >= .6 && lkSeg(xy, sp, lkStar(b2)) < .6) o = mix(o, p2, .7);
    float d = abs(x - sp.x) + abs(y - sp.y);
    if (d < .5) o = vec3(1.);
    else if (d < 1.5 && (abs(x - sp.x) < .5 || abs(y - sp.y) < .5)) o = mix(p3, vec3(1.), .4);
  }
  float cyc = floor(t * .35), head = fr(t * .35) * 300. - 40., q0 = (hash(vec2(cyc, 3.)) - .5) * 80.;
  float df = head - (x + y);
  if (abs(x - y - q0) < .8 && df >= 0. && df < 16.) o = mix(o, vec3(1.), 1. - df / 16.);
  if (ed > 1.5) o = mix(o, p2, .45);
  return o;
}
vec3 lkPrism(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float u = (x + y) / 7., v = (x - y) / 7., fu = u - floor(u), fv = v - floor(v);
  float h = hash(vec2(floor(u) + 40., floor(v) + 40.));
  vec3 o = lkRamp(p0, p1, p2, p3, floor(clamp(l * .7 + .22 + (h - .5) * .4, 0., 1.) * 5. + .5) / 5.);
  if (fu < .12 || fv < .12) o = mix(o, p3, .45);
  float b = fr((x * .6 + y) * .012 - t * .3);
  if (b < .2) o = mix(o, lkRainbow(b / .2 + h * .3 + t * .1), .6);
  if (sin(t * 2. + h * 30.) > .96) o = mix(o, vec3(1.), .55);
  float gx = floor(x / 9.), gy = floor(y / 9.), hh = hash(vec2(gx + 5., gy + 11.));
  if (hh > .8) {
    float ph = .5 + .5 * sin(t * 3. + hh * 50.);
    if (ph > .6) {
      float dx = x - (gx * 9. + 4.), dy = y - (gy * 9. + 4.), r = ph > .88 ? 2. : 1.;
      if ((abs(dx) < .5 && abs(dy) <= r) || (abs(dy) < .5 && abs(dx) <= r)) o = vec3(1.);
    }
  }
  if (ed > 1.5) o = mix(o, lkRainbow((x + y) * .03 + t * .8), .5);
  return o;
}
vec3 lkDivine(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  const vec3 gold = vec3(1., .82, .36), goldHi = vec3(1., .97, .78);
  vec3 o = lkRamp(p0, p1, p2, p3, floor((l * .78 + .12) * 6. + .5) / 6.);
  o = mix(o, p3, .18 * pow(.5 + .5 * sin(t * 2.2), 4.));
  float f = sin(x * .35 + sin(y * .2) * 2.2) * sin(y * .35 + sin(x * .2) * 2.2);
  if (abs(f) < .07 && l > .15) o = mix(o, fr((x - y) * .02 - t * .4) < .12 ? goldHi : gold, .7);
  float col = floor(x / 6.), yy = floor(y + t * 10. + hash(vec2(col, 4.)) * 40.), row = floor(yy / 12.), hb = hash(vec2(col + 9., row));
  if (hb > .84) {
    float dx = x - (col * 6. + 3.), dy = yy - (row * 12. + 6.);
    if (abs(dx) < .5 && abs(dy) < .5) o = vec3(1.);
    else if (abs(abs(dx) + abs(dy) - 1.) < .5) o = mix(o, goldHi, .8);
  }
  if (ed > 1.5) o = mix(o, goldHi, .75); else if (ed > .5) o = mix(o, gold, .35);
  return o;
}
// The second three Tesoros grand prizes (2026-11-07): the same recipes as shadePsionic / shadeSpectre / shadeStorm / lookRim in render/lookfx.ts.
bool lkIs(float a, float b){ return abs(a - b) < .5; }
vec3 lkPsionic(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float lq = floor(l * 5. + .5) / 5.;
  vec3 o = lkRamp(p0, p1, p2, p3, lq * .48 + .03);
  if (lq > .75) o = mix(o, p2, .22);
  float w = sin(x * .23 + t * 1.9) + sin(y * .29 - t * 1.4) + sin((x + y) * .16 + t * .8);
  float f = fr(w * .6 - t * .35);
  if (f < .07) o = mix(o, p2, .75); else if (f < .14) o = mix(o, p2, .3);
  float gx = floor(x / 7.), gy = floor(y / 7.), hh = hash(vec2(gx + 13., gy + 29.));
  if (hh > .74 && l > .08) {
    float ph = .5 + .5 * sin(t * 1.7 + hh * 40.);
    float dx = x - gx * 7. - 2., dy = y - gy * 7. - 2.;
    if (ph > .55 && dx > -.5 && dx < 2.5 && dy > -.5 && dy < 2.5) {
      float b = mod(floor(floor(hh * 4096.) / pow(2., floor(dy + .5) * 3. + floor(dx + .5))), 2.);
      if (b > .5 || (lkIs(dx, 1.) && lkIs(dy, 1.))) o = ph > .88 ? mix(p3, vec3(1.), .6) : p3;
    }
  }
  float beat = pow(.5 + .5 * sin(t * 2.6), 3.);
  if (ed > 1.5) o = mix(o, p2, .2 + .4 * beat);
  return o;
}
vec3 lkSpectre(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  vec3 o = lkRamp(p0, p1, p2, p3, floor((l * .55 + .04) * 4. + .5) / 4.);
  float wq = vn(vec2(x * .2, y * .2 + t * .9));
  float g = vn(vec2(x * .11 + wq * 1.8, y * .11 + t * .7));
  if (g > .78) o = mix(o, p3, .45); else if (g > .64) o = mix(o, p2, .55);
  float heat = vn(vec2(x * .3, y * .22 + t * 4.)) + .5 * vn(vec2(x * .65 + 3., y * .5 + t * 7.));
  float thr = ed > 1.5 ? .8 : ed > .5 ? 1.1 : 1.4;
  if (heat > thr + .35) o = p3; else if (heat > thr + .15) o = mix(p2, vec3(1.), .2); else if (heat > thr) o = p2;
  float fx = floor(x / 13.), fy = floor(y / 12.), hf = hash(vec2(fx + 3., fy + 17.));
  if (hf > .8 && l < .7) {
    float ph = .5 + .5 * sin(t * .9 + hf * 60.);
    if (ph > .72) {
      float dx = x - fx * 13. - 2., dy = y - fy * 12. - 3.;
      bool eye = (lkIs(dy, 0.) && (lkIs(dx, 1.) || lkIs(dx, 2.) || lkIs(dx, 6.) || lkIs(dx, 7.))) || (lkIs(dy, 1.) && (lkIs(dx, 2.) || lkIs(dx, 6.)));
      bool grin = (lkIs(dy, 5.) && dx > .5 && dx < 7.5) || (lkIs(dy, 4.) && (lkIs(dx, 0.) || lkIs(dx, 8.)));
      if (eye || grin) o = ph > .86 ? mix(p3, vec3(1.), .5) : p3;
    }
  }
  return o;
}
vec3 lkStorm(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float lq = floor(l * 5. + .5) / 5.;
  vec3 o = mix(p0, mix(p1, vec3(1.), .32), lq);
  if (vn(vec2(x * .12 - t * .5, y * .16)) > .62) o = mix(o, mix(p1, vec3(1.), .45), .4);
  float k = floor(t * 3.);
  bool on = hash(vec2(k, 5.)) > .3;
  float n = vn(vec2(floor(x / 2.) * .32 + k * 7.31, floor(y / 2.) * .32 + k * 3.17)), d = abs(n - .5);
  if (on && d < .03) o = fr(t * 3.) < .5 ? vec3(1.) : p3; else if (on && d < .065) o = mix(o, p2, .7);
  if (hash(vec2(x, y + floor(t * 18.))) > .985) o = p2;
  o = mix(o, p2, .35 * pow(fr(t * .4), 6.));
  if (ed > 1.5 && vn(vec2(x * .5 + floor(t * 10.) * 3.7, y * .5)) > .5) o = mix(p2, vec3(1.), .4);
  return o;
}
// The Colección Estelar (2026-11-08, meta/starshop.ts): in step with shadeKintsugi / Sakura / Vitral / Abyss / Dawn in render/lookfx.ts.
vec3 lkKintsugi(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float lq = floor(l * 5. + .5) / 5.;
  vec3 o = mix(p0, p1, lq);
  if (lq > .75) o = mix(o, vec3(1.), .16);
  float d1 = abs(vn(vec2(x * .11 + 1.3, y * .11)) + .4 * vn(vec2(x * .27 + 7., y * .27 + 3.)) - .7);
  float d2 = abs(vn(vec2(x * .09 + 20., y * .14 + 9.)) - .5) * 1.2;
  float d = min(d1, d2), pl = fr((x * .7 + y) * .016 - t * .35), glow = .6 + .4 * sin(t * 2. + y * .1);
  if (d < .022) o = pl < .16 ? mix(p3, vec3(1.), .6) : p3; else if (d < .045) o = p2; else if (d < .07) o = mix(o, p2, .3 * glow);
  float s = hash(xy);
  if (s > .992) o = mix(o, p3, .5 + .5 * sin(t * 5. + s * 70.));
  if (ed > 1.5) o = mix(o, p2, .35);
  return o;
}
vec3 lkSakura(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  vec3 o = lkRamp(p0, p1, p2, p3, floor((l * .5 + .5) * 5. + .5) / 5.);
  float sw = abs(sin(x * .22 + 2.2 * sin(y * .12 + t * .4)) + .6 * sin(y * .27 - x * .08 - t * .25));
  if (sw < .09) o = fr((x - y) * .02 - t * .3) < .15 ? p2 : mix(p1, vec3(.85, .12, .25), .6); else if (sw < .16) o = mix(o, p1, .35);
  float col = floor(x / 9.), yy = floor(y - t * 8. + hash(vec2(col, 2.)) * 30.), row = floor(yy / 13.), hp = hash(vec2(col + 5., row));
  if (hp > .72) {
    float dx = x - (col * 9. + 3. + floor(1.5 * sin(row + t) + .5)), dy = yy - (row * 13. + 5.), m = abs(dx) + abs(dy);
    if (m < .5) o = vec3(1.); else if (m < 1.5) o = p2;
  }
  if (ed > 1.5) o = mix(o, p2, .45);
  return o;
}
vec3 lkJewel(float k){ return k < 1. ? vec3(.92, .14, .3) : k < 2. ? vec3(.2, .42, 1.) : k < 3. ? vec3(.14, .8, .46) : k < 4. ? vec3(1., .7, .14) : vec3(.68, .28, .98); }
vec3 lkVitral(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float gx = floor(x / 6.), gy = floor(y / 6.), b1 = 1e9, b2 = 1e9, id = 0.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    float cx = gx + float(i), cy = gy + float(j);
    float d = length(vec2(x - (cx * 6. + hash(vec2(cx, cy + 3.)) * 6.), y - (cy * 6. + hash(vec2(cx + 7., cy)) * 6.)));
    if (d < b1) { b2 = b1; b1 = d; id = hash(vec2(cx + 11., cy + 17.)); } else if (d < b2) b2 = d;
  }
  float sweep = fr((x * .8 + y) * .012 - t * .22);
  if (l < .2) return fr((x - y) * .05 - t * .5) < .1 ? p2 : p0;
  float lq = floor(l * 6. + .5) / 6.;
  vec3 o = lkJewel(min(4., floor(id * 5.))) * (.36 + 1.02 * lq);
  if (lq > .8) o = mix(o, vec3(1.), .5 * (lq - .8) / .2 + .12);
  float beat = .5 + .5 * sin(t * 1.6 + id * 40.);
  o = mix(o, o * 1.35, beat * .6);
  if (b2 - b1 < .55) o = mix(o, p2, .75);
  if (sweep < .2) o = mix(o, vec3(1.), .55 * (1. - sweep / .2));
  if (ed > 1.5) o = mix(o, p2, .3);
  return o;
}
vec3 lkAbyss(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float lq = floor(l * 5. + .5) / 5.;
  vec3 o = l < .2 ? p0 : mix(p1, mix(p2, vec3(1.), .15), lq * lq * .9);
  float row = floor(y / 4.), px = (x + mod(row, 2.) * 3.) / 6., cx = floor(px), fx = px - cx, fy = (y - row * 4. + .5) / 4., id = hash(vec2(cx + 3., row + 11.));
  if (fy > .75 - abs(fx - .5) * .8) o *= .84;
  if (id > .5 && l >= .2) {
    float wv = pow(.5 + .5 * sin(x * .06 + y * .09 - t * 2.4 + id * 3.), 3.);
    float sq = length(vec2((fx - .5) * 6., (fy - .5) * 4.));
    if (sq < 1.05) { o = mix(o, id > .86 ? p3 : p2, .25 + .75 * wv); if (sq < .5 && wv > .8) o = vec3(1.); }
  }
  if (fr(y * .012 - t * .12) < .06) o = mix(o, p2, .18);
  if (hash(vec2(x, y + floor(t * 3.))) > .99) o = p2;
  if (ed > 1.5) o = mix(o, p2, .25 + .35 * pow(.5 + .5 * sin(t * 2.4), 3.));
  return o;
}
vec3 lkDawn(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  vec3 o = lkRamp(p0, p1, p2, p3, floor(clamp(l * 1.05 + .08 - y * .004, 0., 1.) * 6. + .5) / 6.);
  float n = vn(vec2(x * .12 - t * .4, y * .2)) + .5 * vn(vec2(x * .27 - t * .7 + 3., y * .4));
  if (n > .98) o = mix(o, p3, .75); else if (n > .85) o = mix(o, p2, .4);
  if (fr((x - y * .6) * .02 - t * .3) < .07) o = mix(o, vec3(1.), .7);
  if (ed > 1.5) o = mix(o, p2, .6); else if (ed > .5) o = mix(o, p2, .2);
  return o;
}
// The rim on the transparent pixel touching the sprite; a = 0 leaves it empty.
vec4 lkRim(float st, vec2 xy, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  if (st < 13.5) {
    float h = vn(vec2(x * .3, y * .25 + t * 6.)) + .5 * vn(vec2(x * .7 + 2., y * .5 + t * 10.));
    if (h < .5) return vec4(0.);
    return vec4(h > 1. ? p3 * 1.1 : h > .75 ? p2 * 1.2 : p1 * 1.5, 1.);
  } else if (st < 14.5) {
    if (mod(x + y, 3.) < .5) return vec4(0.);
    if (hash(xy) > .93) return vec4(mix(p3, vec3(1.), .4), 1.);
    return vec4(mod(floor(x / 2.) + floor(y / 2.), 2.) < .5 ? p2 : mix(p2, p3, .5), 1.);
  }
  if (st < 15.5) {
    float n = vn(vec2(x * .4 + t * 1.6, y * .4));
    if (n < .22) return vec4(0.);
    return vec4(n > .38 ? vec3(1.) : p3, 1.);
  }
  if (st < 16.5) {
    if (hash(vec2(x, y + floor(t * 6.))) > .9) return vec4(1.);
    float n = vn(vec2(x * .5 + t * 2., y * .5));
    return n > .62 ? vec4(1.) : n > .4 ? vec4(p2, 1.) : vec4(0.);
  }
  if (st < 17.5) {
    if (mod(x + y + floor(t * 8.), 4.) < .5) return vec4(0.);
    return vec4(lkRainbow((x + y) * .03 + t * .8), 1.);
  }
  if (st < 18.5) {
    if (mod(x * 3. + y * 7. + floor(t * 6.), 5.) < .5) return vec4(0.);
    return vec4(sin(x * .7 - y * .4 + t * 5.) > 0. ? vec3(1., .97, .78) : vec3(1., .82, .36), 1.);
  }
  if (st < 19.5) {
    if (hash(vec2(x, y + floor(t * 5.))) > .93) return vec4(1.);
    float n = fr((x - y) * .125 + t * 1.5);
    return n < .3 ? vec4(0.) : vec4(n > .7 ? p3 : p2, 1.);
  }
  if (st < 20.5) {
    float h = vn(vec2(x * .35, y * .3 + t * 5.));
    return h < .45 ? vec4(0.) : vec4(h > .72 ? p3 : p2, 1.);
  }
  if (st < 21.5) {
    float n = vn(vec2(x * .5 + floor(t * 10.) * 3.7, y * .5));
    return n < .45 ? vec4(0.) : vec4(n > .62 ? vec3(1.) : p2, 1.);
  }
  if (st < 22.5) { float n = vn(vec2(x * .5 + t * .8, y * .5)); return n < .5 ? vec4(0.) : vec4(n > .66 ? p3 : p2, 1.); }
  if (st < 23.5) { float n = vn(vec2(x * .45 + t * .5, y * .45 - t * .9)); return n < .42 ? vec4(0.) : vec4(n > .62 ? p3 : p2, 1.); }
  if (st < 24.5) { if (hash(vec2(x, y + floor(t * 4.))) > .9) return vec4(1.); return vec4(fr((x + y) * .1 - t * .8) < .2 ? lkJewel(floor(fr((x + y) * .025) * 5.)) : p2, 1.); }
  if (st < 25.5) { float n = fr((x + y) * .14 - t * 1.2); if (n < .5) return vec4(0.); return vec4(hash(xy) > .9 ? p3 : p2, 1.); }
  if (st < 26.5) {
    float n = vn(vec2(x * .35 + t * .4, y * .35 - t * 1.8));
    return n < .4 ? vec4(0.) : vec4(n > .6 ? p3 : p2, 1.);
  }
  // Relieve (Míticos): a closed thread of gold with a glint that runs along it (p2, p3 are the wire's ramp).
  if (st < 27.5) { float n = fr((x + y) * .045 - t * .6); return vec4(n < .14 ? vec3(1.) : n < .45 ? p3 : p2, 1.); }
  // Vanguardia: foam and indigo, flickering data, marigold petals and a neon sign.
  if (st < 28.5) return vec4(hash(vec2(floor((x + floor(t * 4.)) / 2.), floor(y / 2.))) > .4 ? p3 : p1, 1.);
  if (st < 29.5) { float h = hash(vec2(floor(y / 2.) + .5, floor(t * 10.))); return h < .45 ? vec4(0.) : vec4(h > .8 ? p3 : p2, 1.); }
  if (st < 30.5) { float n = hash(vec2(floor((x + y + floor(t * 3.)) / 2.), 1.5)); return n > .75 ? vec4(0.) : vec4(n > .4 ? p2 : vec3(1., .48, .1), 1.); }
  if (st < 31.5) {
    if (hash(vec2(floor(t * 12.), 3.)) > .93) return vec4(0.);
    return vec4(fr(y * .12 - t * 1.2) < .5 ? p1 : p3, 1.);
  }
  // The third six Tesoros grand prizes (2026-11-21): crystal shards, frosting, icicles, thorny filigree, an energy dash and slime.
  if (st < 32.5) {
    if (hash(floor(xy / 2.)) < .4) return vec4(0.);
    if (hash(vec2(x, y + floor(t * 3.))) > .9) return vec4(1.);
    return vec4(hash(vec2(x + 7., y)) > .5 ? p2 : p3, 1.);
  }
  if (st < 33.5) {
    if (mod(x + y + floor(t * 2.), 5.) < .5) return vec4(0.);
    float h = hash(floor(xy / 2.));
    return vec4(h > .85 ? p1 : h > .72 ? p2 : p3, 1.);
  }
  if (st < 34.5) {
    if (hash(vec2(x, y + floor(t * 3.))) > .94) return vec4(1.);
    if (hash(vec2(floor(x / 2.), 7.)) > .45) return vec4(hash(xy) > .5 ? p3 : p2, 1.);
    return mod(y, 2.) < .5 ? vec4(p2, 1.) : vec4(0.);
  }
  if (st < 35.5) {
    float n = vn(vec2(x * .6 + floor(t * 4.) * 1.3, y * .6));
    return n < .42 ? vec4(0.) : vec4(n > .66 ? p3 : mod(x + y, 3.) < .5 ? p1 : p2, 1.);
  }
  if (st < 36.5) {
    float n = fr((x + y) * .125 - t * 2.);
    return n < .35 ? vec4(0.) : vec4(n > .85 ? vec3(1.) : mod(floor((x + y) / 8.), 2.) < .5 ? p3 : p2, 1.);
  }
  float n = vn(vec2(x * .4, y * .3 - t * 1.5));
  return n < .45 ? vec4(0.) : vec4(n > .68 ? p3 : p2, 1.);
}
// Vanguardia (meta/starshop.ts VANGUARD): the same recipes as shadeUkiyo / shadeGlitch / shadeCalavera / shadeSynth in render/lookfx.ts.
vec3 lkUkiyo(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float k = l < .26 ? 0. : l < .56 ? 1. : l < .8 ? 2. : 3.;
  vec3 o = k < .5 ? p0 : k < 1.5 ? p1 : k < 2.5 ? p2 : p3;
  float wy = floor(y + 2. * sin(x * .35 + t * 1.2));
  if (k > .5 && k < 2.5 && mod(wy, 7.) < .5) o = k < 1.5 ? p2 : p3;
  if (ed > 1.5 && k > .5 && hash(vec2(floor(x / 2.) + floor(t * 2.), floor(y / 2.))) > .55) o = p3;
  return o;
}
vec3 lkGlitch(vec3 c, vec2 xy, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float tick = floor(t * 8.), bandY = floor(y / 3.);
  float dx = hash(vec2(bandY + 1.3, tick)) > .84 ? floor((hash(vec2(bandY, tick + 7.)) - .5) * 10. + .5) : 0.;
  vec2 u0 = vUv + vec2(dx * uTexel.x, 0.);
  vec3 s0 = alphaAt(u0) > .5 ? texture2D(map, u0).rgb : c;
  vec2 ur = u0 - vec2(uTexel.x, 0.), ub = u0 + vec2(uTexel.x, 0.);
  vec3 o = vec3(alphaAt(ur) > .5 ? texture2D(map, ur).r : s0.r, s0.g, alphaAt(ub) > .5 ? texture2D(map, ub).b : s0.b);
  float l2 = clamp((dot(o, vec3(.299, .587, .114)) - .08) / .84, 0., 1.);
  o = mix(o, lkRamp(p0, p1, p2, p3, l2), .45);
  if (abs(dx) > .5) o = mix(o, dx > 0. ? p3 : p2, .3);
  if (mod(y, 2.) < .5) o *= .86;
  float hs = hash(vec2(floor(x / 4.) + 9.1, floor(y / 4.) + floor(t * 5.) * 1.7));
  if (hs > .94) o = hash(vec2(x + tick, y)) > .5 ? p3 : p0;
  return o;
}
vec3 lkCalavera(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  vec3 bone = l < .2 ? p0 : l < .4 ? mix(p1, p3, .45) : l < .72 ? p3 * .9 : p3;
  vec3 o = bone;
  if (l >= .4) {
    float fx = floor(x / 7.), fy = floor(y / 7.), hh = hash(vec2(fx + 3., fy + 7.));
    if (hh > .3) {
      float ox = fx * 7. + 2. + mod(floor(hh * 50.), 3.), oy = fy * 7. + 2. + mod(floor(hh * 70.), 3.);
      float dx = abs(x - ox), dy = abs(y - oy), md = dx + dy;
      bool on = sin(t * 2. + hh * 40.) > 0.;
      float k = mod(floor(hh * 400.), 4.);
      vec3 col = k < .5 ? p1 : k < 1.5 ? p2 : k < 2.5 ? vec3(.24, .84, .82) : vec3(.66, .42, 1.);
      if (md < .5) o = on ? vec3(1.) : p2;
      else if (md < 1.5) o = col;
      else if (md < 2.5 && abs(dx - 1.) < .5) o = mix(col, bone, on ? .2 : .55);
    }
  }
  if (ed > 1.5 && l >= .2) o = mod(x + y, 4.) < 2. ? p1 : p2;
  return o;
}
vec3 lkSynth(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  vec3 o = l < .2 ? p0 : l < .38 ? mix(p0, p1, .55) : l < .56 ? p1 : l < .74 ? mix(p1, p2, .6) : l < .9 ? p2 : vec3(1., .96, .7);
  if (l >= .56 && fr((y - t * 4.) / 5.) < .2) o = mix(o, p0, .55);
  if (l >= .2 && l < .38 && fr((x + y * .5 + t * 3.) / 8.) < .125) o = mix(o, p3, .6);
  if (l > .5 && fr((x + y) * .03 - t * .4) < .05) o = mix(p3, vec3(1.), .6);
  if (ed > 1.5 && l >= .2) o = mix(o, p3, .6);
  return o;
}

// The third six Tesoros grand prizes (2026-11-21): the same recipes as shadeGeode / Candy / Frost / Gothic / Circuit / Toxic and lookRim in render/lookfx.ts.
vec3 lkGeode(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  if (l < .15) return p0;
  float lq = floor(l * 4. + .5) / 4.;
  vec3 o = mix(vec3(.1, .12, .11), vec3(.44, .49, .45), lq);
  float gx = floor(x / 9.), gy = floor(y / 9.), b1 = 1e9, b2 = 1e9, id = 0.;
  vec2 sp = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    float cx = gx + float(i), cy = gy + float(j);
    vec2 pp = vec2(cx * 9. + 1. + hash(vec2(cx, cy + 5.)) * 7., cy * 9. + 1. + hash(vec2(cx + 3., cy)) * 7.);
    float d = length(xy - pp);
    if (d < b1) { b2 = b1; b1 = d; id = hash(vec2(cx + 9., cy + 13.)); sp = pp; } else if (d < b2) b2 = d;
  }
  float edge = b2 - b1;
  float k = .5 + .5 * sin(t * .55 + id * 37.);
  float open = clamp((k - .28) * 10., 0., 7.);
  float glow = .5 + .5 * sin(t * 2. + id * 20.);
  if (edge < open + .9) {
    if (edge < .9) o = mix(p1, p2, glow);
    else if (edge < 1.9) o = p1;
    else if (edge < 2.8) o = mix(p2, p3, .25);
    else if (edge < 3.6) o = p3;
    else {
      float f = mod(floor((atan(y - sp.y, x - sp.x) + 3.1416) * .955 + id * 6.), 3.);
      o = f < .5 ? p2 : f < 1.5 ? mix(p2, p3, .45) : mix(p1, p2, .6);
      if (hash(vec2(x, y + floor(t * 4.))) > .975) o = vec3(1.);
    }
    o = mix(o, o * .6, (1. - lq) * .45);
  } else if (edge < 1.3) o = mix(o, p2, .35 + .25 * glow);
  if (ed > 1.5) o = mix(o, p2, .3);
  return o;
}
vec3 lkSprinkle(float k){ return k < .5 ? vec3(1., .48, .72) : k < 1.5 ? vec3(.54, .94, .82) : k < 2.5 ? vec3(1., .86, .3) : k < 3.5 ? vec3(.72, .56, 1.) : vec3(1.); }
vec3 lkCandy(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  if (l < .16) return p0;
  float lq = floor(l * 4. + .5) / 4.;
  float s = (x + y) * .12 + 1.2 * sin(y * .12 + t * .8) - t * .6;
  float b = floor(fr(s) * 3.);
  vec3 o = b < .5 ? p1 : b < 1.5 ? p3 : p2;
  o = mix(o, p0, (1. - lq) * .5);
  if (lq > .7) o = mix(o, vec3(1.), .15);
  if (fr((x - y * .5) * .025 - t * .35) < .06) o = mix(o, vec3(1.), .7);
  float cx = floor(x / 5.), cy = floor(y / 5.), h = hash(vec2(cx + 1., cy + 2.));
  if (h > .68 && sin(t * 1.5 + h * 50.) > -.3) {
    float dx = x - cx * 5. - 1., dy = y - cy * 5. - 2.;
    bool hit = h > .84 ? (dx > -.5 && dx < .5 && dy > -.5 && dy < 1.5) : (dx > -.5 && dx < 1.5 && dy > -.5 && dy < .5);
    if (hit) o = lkSprinkle(mod(floor(h * 997.), 5.));
  }
  if (ed > 1.5) o = mix(o, p3, .55);
  return o;
}
vec3 lkFrost(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float lq = floor(l * 4. + .5) / 4.;
  vec3 o = lkRamp(p0, p1, p2, p3, lq * .55 + .02);
  if (abs(vn(vec2(x * .1, y * .1)) - .5) < .02) o = mix(o, p2, .4);
  float g = vn(vec2(x * .06 + 3., y * .06)) - (ed > 1.5 ? .3 : ed > .5 ? .15 : 0.);
  float cover = .42 + .32 * sin(t * .45);
  if (g < cover) {
    float r = 1. - abs(2. * vn(vec2(x * .17 + 7., y * .17 + 1.)) - 1.);
    if (r > .9) o = p3;
    else if (r > .64 && mod(x + y, 4.) < .5) o = mix(o, p3, .75);
    else if (r > .64 && mod(x - y + 400., 4.) < .5) o = mix(o, p2, .6);
    if (cover - g < .03) o = mix(p2, vec3(1.), .5);
  }
  if (hash(vec2(x, y + floor(t * 2.))) > .99) o = vec3(1.);
  if (ed > 1.5) o = mix(o, p3, .45);
  return o;
}
vec3 lkGothic(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float lq = floor(l * 4. + .5) / 4.;
  vec3 o = lkRamp(p0, p1, p2, p3, lq * .26 + .02);
  if (fr(x * .03 + sin(y * .05) * .3 - t * .1) < .1) o = mix(o, p2, .25);
  if (l >= .15) {
    float u = mod(x, 8.) - 4., v = mod(y, 11.), au = abs(u);
    bool arch = v < 5.5 ? abs(length(vec2(au + 2., v - 5.)) - 6.) < .6 : au > 3.5;
    bool ring = lkIs(abs(u) + abs(v - 7.), 1.);
    if (arch || ring) {
      float w = .5 + .5 * sin(x * .05 + y * .09 - t * 1.2);
      o = w > .85 ? mix(p2, p3, .4) : mix(p1 * 1.3, p2, w);
    }
  }
  o = mix(o, p2, .1 * clamp(1. - y * .02, 0., 1.));
  float row = floor(y / 14.);
  if (hash(vec2(row, 9.)) > .4) {
    float bx = floor(fr(t * .12 + hash(vec2(row, 3.))) * 96.) - 16., dx = x - bx, dy = y - (row * 14. + 5.);
    if (dx > -.5 && dx < 4.5 && dy > -.5 && dy < 2.5) {
      bool up = mod(floor(t * 6.), 2.) < .5;
      bool on = up ? (dy < .5 ? (dx < .5 || dx > 3.5) : dy < 1.5 ? true : (lkIs(dx, 1.) || lkIs(dx, 3.)))
        : (dy < .5 ? lkIs(dx, 2.) : dy < 1.5 ? true : (dx < .5 || dx > 3.5));
      if (on) o = p0;
    }
  }
  if (ed > 1.5) o = mix(o, p2, .35);
  return o;
}
vec3 lkCircuit(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  if (l < .15) return p0;
  float lq = floor(l * 4. + .5) / 4.;
  vec3 o = mix(p0, mix(p1, vec3(1.), .15), lq);
  float cx = floor(x / 6.), cy = floor(y / 6.), lx = x - cx * 6., ly = y - cy * 6., h = hash(vec2(cx + 4., cy + 8.));
  bool hz = ly < .5 && hash(vec2(cx, cy + 21.)) > .35;
  bool vt = lkIs(lx, 3.) && hash(vec2(cx + 17., cy)) > .4;
  bool dg = h > .8 && abs(lx - ly) < .5;
  float charge = pow(fr(t * .33), 8.);
  if (h > .93) {
    if (lx > .5 && lx < 4.5 && ly > .5 && ly < 4.5) o = ((lx < 1.5 || lx > 3.5) && mod(y, 2.) < .5) ? p2 : mix(p0, p1, .4);
  } else if (hz || vt || dg) {
    o = mix(mix(p2, p1, .4), p2, lq * .6 + charge * .4);
    float p = fr((x + y) * .05 - t * .9 + h);
    if (p < .03) o = vec3(1.); else if (p < .09) o = p3;
  }
  if (lx < 1.5 && ly < 1.5 && hash(vec2(cx + 2., cy + 30.)) > .7) o = mix(p2, vec3(1.), .3);
  if (abs(y - fr(t * .3) * 80.) < 1.) o = mix(o, p3, .5);
  if (ed > 1.5) o = mix(o, p3, .35);
  return o;
}
vec3 lkToxic(float l, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float t = uTime, x = xy.x, y = xy.y;
  float lq = floor(l * 5. + .5) / 5.;
  vec3 o = mix(p0, p1, lq);
  if (lq > .75) o = mix(o, vec3(.6, .4, .8), .35);
  float r = 1. - abs(2. * vn(vec2(x * .16 + t * .05, y * .16)) - 1.), pu = .5 + .5 * sin(t * 2.5 - (x + y) * .06);
  if (r > .95) o = mix(p2, p3, pu * .6); else if (r > .88) o = mix(o, p2, .5 * pu + .2);
  float bx = floor(x / 8.), by = floor(y / 8.), hb = hash(vec2(bx + 6., by + 2.));
  if (hb > .74 && l >= .15) {
    float ph = fr(t * .5 + hb * 7.), d = length(vec2(x - bx * 8. - 4., y - by * 8. - 4.));
    if (abs(d - ph * 3.2) < .6) o = ph > .88 ? p3 : p2;
  }
  float col = floor(x / 5.), hd = hash(vec2(col, 4.));
  if (hd > .6 && lkIs(x - col * 5., 2.)) {
    float yd = fr(t * .25 + hd * 3.) * 70.;
    if (y < yd && y >= yd - 1.) o = p3; else if (y < yd && y > yd - 6.) o = p2;
  }
  if (ed > 1.5) o = mix(o, p2, .25);
  return o;
}

// Aspectos Míticos (meta/mythic.ts): the relief baked in Blender (uAux: R, G = normal, B = region · tone · occlusion), lit live by a light
// that swings over the piece. Five materials, each with its own ramp in consecutive rows of the palette texture (wire, body, inlay,
// metal, light). The same recipe as shadeRelief in render/lookfx.ts.
vec3 lkPalAt(float i, float r){ return texture2D(uLookPal, vec2((i + .5) / 4., (vLook.y + r + .5) / ${Vi}.)).rgb; }
vec3 lkRampAt(float r, float l){ return lkRamp(lkPalAt(0., r), lkPalAt(1., r), lkPalAt(2., r), lkPalAt(3., r), l); }
vec3 lkRelief(vec2 xy, float ed){
  float t = uTime;
  vec3 ax = texture2D(uAux, vUv).rgb;
  float bb = floor(ax.b * 255. + .5);
  float reg = floor(bb / 32.), tone = floor(mod(bb, 32.) / 8.), ao = mod(bb, 8.) / 7.;
  vec2 nx = ax.rg * 2. - 1.;
  vec3 n = vec3(nx, sqrt(max(0., 1. - dot(nx, nx))));
  float a = t * 1.05;
  vec3 L = normalize(vec3(cos(a) * .66, .52 + .2 * sin(a * .5), .6));
  float d = max(0., dot(n, L));
  float sp = pow(max(0., dot(n, normalize(L + vec3(0., 0., 1.)))), 20.);
  float v = (.2 + d * .62 + (tone - 1.) * .14) * (.6 + .4 * ao);
  v = floor(clamp(v, 0., 1.) * 8. + .5) / 8.;
  vec3 o;
  if (reg < .5) { o = lkRampAt(0., v * .78 + .06); if (sp > .5) o = lkPalAt(3., 0.); }
  else if (reg < 1.5) {
    o = lkRampAt(1., v * .95);
    if (sp > .45) o = mix(o, lkPalAt(3., 1.), .9);
    float fl = hash(xy + 3.7);
    if (fl > .95 && sin(t * 2.5 + fl * 90.) > .1) o = lkPalAt(2., 3.);
  } else if (reg < 2.5) {
    o = lkRampAt(2., v * .78 + .2 + .07 * sin(t * 2.2 + xy.y * .3));
    if (sp > .45) o = mix(o, vec3(1.), .75);
  } else if (reg < 3.5) {
    float m = v * v * (3. - 2. * v);
    o = lkRampAt(3., m * .78 + .22 * (.5 + .5 * sin(n.x * 5. + n.y * 3. + a * 2.)));
    if (sp > .35) o = mix(o, vec3(1.), .85);
  } else { o = mix(lkPalAt(2., 4.), lkPalAt(3., 4.), .5 + .5 * sin(t * 4.)); }
  // The sun's pulse: a line of golden light that climbs the body every few seconds.
  float py = 70. - fr(t * .2) * 110.;
  if (abs(xy.y - py) < 1. && reg > .5 && reg < 3.5) o = mix(o, lkPalAt(3., 3.), .55);
  if (ed > 1.5 && reg > .5) o = mix(o, lkPalAt(3., 2.), .22);
  return o;
}
vec3 lookColor(float st, vec3 c, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){
  float l = clamp((dot(c, vec3(.299, .587, .114)) - .08) / .84, 0., 1.);
  float t = uTime;
  vec3 o;
  if (st < 1.5) { o = l < .25 ? p0 : l < .5 ? p1 : l < .75 ? p2 : p3; }
  else if (st < 2.5) {
    o = lkRamp(p0, p1, p2, p3, l * .85);
    float crack = hash(floor(xy / 2.));
    float pulse = .75 + .25 * sin(t * 3. + xy.y * .25);
    if (l > .62) o = mix(o, p3 * 1.25, (l - .62) * 2.2 * pulse);
    if (crack > .94) o = p2 * 1.5 * pulse;
  } else if (st < 3.5) {
    o = lkRamp(p0, p1, p2, p3, l * .6 + .4);
    if (fract((xy.x + xy.y) * .035 - t * .45) < .07) o = mix(o, vec3(1.), .7);
    float s = hash(xy);
    if (s > .985) o = mix(o, vec3(1.), .5 + .5 * sin(t * 5. + s * 40.));
  } else if (st < 4.5) {
    o = lkRamp(p0, p1, p2, p3, pow(l, .9));
    if (fract((xy.x - xy.y * .5) * .028 - t * .35) < .09) o = mix(o, p3, .85);
  } else if (st < 5.5) {
    float h = l * 1.4 + (xy.x + xy.y) * .012 + t * .3;
    vec3 rb = .6 + .4 * cos(6.2832 * (h + vec3(0., .33, .66)));
    o = mix(lkRamp(p0, p1, p2, p3, l), rb, .5);
    if (mod(xy.y, 3.) < .5) o *= .86;
  } else if (st < 6.5) { o = lkRamp(p0, p1, p2, p3, l * .62); }
  else if (st < 7.5) {
    o = lkRamp(p0, p1, p2, p3, l * .72);
    o = mix(o, p2, .18 * (.5 + .5 * sin(xy.x * .06 + xy.y * .04 + t * .4)));
    float s = hash(xy);
    if (s > .972) o = mix(o, vec3(1.), .55 + .45 * sin(t * 4. + s * 60.));
  } else if (st < 8.5) { o = l < .33 ? p0 : l < .68 ? p1 : p2; }
  else if (st < 9.5) { o = lkRamp(p0, p1, p2, p3, l) * (.84 + .16 * hash(xy)); }
  else if (st < 10.5) { o = l < .28 ? p0 : l < .55 ? p1 : p2; }
  else if (st < 11.5) {
    o = lkRamp(p0, p1, p2, p3, l);
    float f = .5 + .5 * sin(xy.y * .45 + t * 9. + xy.x * .21);
    o = mix(o, p3, .22 * f * l);
  } else if (st < 12.5) {
    o = lkRamp(p0, p1, p2, p3, l * .8);
    float k = max(0., sin(xy.y * .12 - t * 1.5 + sin(xy.x * .08) * 2.));
    o = mix(o, p2, .55 * k * k * k);
  } else if (st < 13.5) { o = lkEmber(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 14.5) { o = lkVerdant(l, xy, p0, p1, p2, p3);
  } else if (st < 15.5) { o = lkTidal(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 16.5) { o = lkAstral(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 17.5) { o = lkPrism(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 18.5) { o = lkDivine(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 19.5) { o = lkPsionic(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 20.5) { o = lkSpectre(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 21.5) { o = lkStorm(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 22.5) { o = lkKintsugi(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 23.5) { o = lkSakura(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 24.5) { o = lkVitral(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 25.5) { o = lkAbyss(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 26.5) { o = lkDawn(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 27.5) { o = lkRelief(xy, ed);
  } else if (st < 28.5) { o = lkUkiyo(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 29.5) { o = lkGlitch(c, xy, p0, p1, p2, p3);
  } else if (st < 30.5) { o = lkCalavera(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 31.5) { o = lkSynth(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 32.5) { o = lkGeode(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 33.5) { o = lkCandy(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 34.5) { o = lkFrost(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 35.5) { o = lkGothic(l, xy, ed, p0, p1, p2, p3);
  } else if (st < 36.5) { o = lkCircuit(l, xy, ed, p0, p1, p2, p3);
  } else { o = lkToxic(l, xy, ed, p0, p1, p2, p3); }
  return clamp(o, 0., 1.);
}
#else
vec3 lookColor(float st, vec3 c, vec2 xy, float ed, vec3 p0, vec3 p1, vec3 p2, vec3 p3){ return c; }
vec4 lkRim(float st, vec2 xy, vec3 p1, vec3 p2, vec3 p3){ return vec4(0.); }
#endif
vec3 srgbToLin(vec3 c){ return pow(c, vec3(2.2)); }
vec3 linToSrgb(vec3 c){ return pow(c, vec3(1. / 2.2)); }
vec3 lookPal(float i){ return texture2D(uLookPal, vec2((i + .5) / 4., (vLook.y + .5) / ${Vi}.)).rgb; }
void main(){
  vec4 c = texture2D(map, vUv);
  // 0 none, 1 gold(elite), 2 red(alpha), 3 white(player), 4 cyan(capture), 5+h shiny (h = hue/6.2832), 7 violet(Dominante),
  // 8 green(Invocador), 9+h shiny colours without an outline (Aspecto variocolor, the player), 10+h the same with the white one.
  float code = vFx.z;
  // 11+h / 12+h / 13+h: the same three looks with the tint of the species in h (SHINY_TINT) instead of the hue shift: no outline, white, rainbow.
  // 20 / 21 / 22: Formas Máximas (game/forms.ts): Dinamax, Gigamax (its colour in vTint.rgb) and megaevolución.
  float formMode = code > 19.5 ? floor(code + .5) - 19. : 0.;
  float shinyHue = ((code > 4.9 && code < 6.5) || (code > 8.9 && code < 10.95)) ? fract(code) * 6.2832 : -1.;
  // 16: an invader of the Versus (game/versus.ts): the rival's red and white, marching around the silhouette, two texels thick.
  bool invader = code > 15.5 && code < 16.5;
  float tintHue = code > 10.95 && code < 14.5 ? fract(code) * 6.2832 : -1.;
  // A Forma Máxima wears the shiny colour too: its tint weight, negative, carries it (-(1 + hue) shiny, -(10 + tint) tinted species; shinyFormW),
  // applied to the body before the form's own glow. Positive weights are the usual status tint.
  float fHue = -1., fTint = -1.;
  if (formMode > .5 && vTint.w < -.5) { if (vTint.w < -9.5) fTint = (-vTint.w - 10.) * 6.2832; else fHue = (-vTint.w - 1.) * 6.2832; }
  float tintW = max(vTint.w, 0.);
  float outline = formMode > .5 ? 0. : invader ? 2. : code > 12.95 ? 5. : code > 10.95 ? (code > 11.95 ? 3. : 0.) : code > 9.95 ? 3. : code > 8.9 ? 0. : code;
  // The code's fraction .3 = «Reducir destellos» (game/forms.ts formShade): the form effects pulse and flicker at a third of the speed.
  float fT = uTime * (fract(code) > .2 && formMode > .5 ? .3 : 1.);
  vec3 formCol = formMode < 1.5 ? vec3(1., .14, .3) : vTint.rgb;
  float a = c.a;
  vec3 col = c.rgb;
  // Looks that draw an outline (shadow 6, neon 8, ink 10, flame 11): it replaces the code's one.
  float lk = vLook.x;
  bool lookOut = lk > 5.5 && (lk < 6.5 || (lk > 7.5 && lk < 8.5) || (lk > 9.5 && lk < 11.5) || lk > 12.5);
  if (a < 0.5) {
    // Formas Máximas: each kind has its own look. Dinamax: a red pulsing energy outline with flame tongues. Gigamax: the same in the form's
    // colour with crackling white sparks. Mega: NO outline, only sparse prismatic sparkles around it (the pearly sheen is inside the body).
    if (formMode > .5) {
      vec2 tx = uTexel, px = floor(vUv / tx);
      float n1 = max(max(alphaAt(vUv+vec2(tx.x,0.)), alphaAt(vUv-vec2(tx.x,0.))), max(alphaAt(vUv+vec2(0.,tx.y)), alphaAt(vUv-vec2(0.,tx.y))));
      float n2 = max(max(alphaAt(vUv+vec2(2.*tx.x,0.)), alphaAt(vUv-vec2(2.*tx.x,0.))), max(alphaAt(vUv+vec2(0.,2.*tx.y)), alphaAt(vUv-vec2(0.,2.*tx.y))));
      if (formMode > 2.5) {
        float hs = hash(px + floor(fT * 5.));
        vec3 pc = .65 + .35 * cos(fT * 3. + (px.x + px.y) * .25 + vec3(0., 2.1, 4.2));
        // A mega with no sheet of its own (SpriteCollab has none: vTint.rgb is its stone's colour) is the base species, so its energy has to say
        // «mega»: a bright rim of the stone's colour, short tongues of it rising off the silhouette that shift towards the prism, and a broken halo.
        if (max(vTint.r, max(vTint.g, vTint.b)) > .01) {
          vec3 ac = srgbToLin(vTint.rgb), pl = srgbToLin(pc);
          if (n1 > .5) { gl_FragColor = vec4(mix(ac, vec3(1.), .35) * (1.5 + .3 * sin(fT * 6. + px.y * .3)), 1.); return; }
          for (int k = 2; k < 6; k++) {
            float fk = float(k);
            if (alphaAt(vUv - vec2(0., fk * tx.y)) > .5 && hash(vec2(px.x * 1.37, floor(fT * 9. + px.x * .41))) > fk / 6.5) {
              gl_FragColor = vec4(mix(mix(ac, pl, .35), ac * .6, fk / 6.) * 1.7, 1.); return;
            }
          }
          if (n2 > .5 && hash(px + floor(fT * 7.)) > .6) { gl_FragColor = vec4(mix(ac, pl, .5) * 1.5, 1.); return; }
        }
        if ((n1 > .5 && hs > .86) || (n2 > .5 && hs > .95)) { gl_FragColor = vec4(srgbToLin(mix(pc, vec3(1.), .4)) * 1.5, 1.); return; }
        discard;
      }
      if (n1 > .5) { gl_FragColor = vec4(srgbToLin(mix(formCol, vec3(1.), .2)) * (1.45 + .35 * sin(fT * 7.)), 1.); return; }
      for (int k = 2; k < 7; k++) {
        float fk = float(k);
        if (alphaAt(vUv - vec2(0., fk * tx.y)) > .5 && hash(vec2(px.x * 1.37, floor(fT * 11. + px.x * .41))) > fk / (formMode > 1.5 ? 9. : 7.5)) {
          gl_FragColor = vec4(srgbToLin(mix(mix(formCol, vec3(1.), .25), formCol * .55, fk / 7.)) * 1.8, 1.); return;
        }
      }
      if (formMode > 1.5) {
        // Gigamax: white-hot sparks of current flicker around the silhouette, a step farther out than the outline.
        float n3 = max(max(alphaAt(vUv+vec2(3.*tx.x,0.)), alphaAt(vUv-vec2(3.*tx.x,0.))), max(alphaAt(vUv+vec2(0.,3.*tx.y)), alphaAt(vUv-vec2(0.,3.*tx.y))));
        if (n3 > .5 && hash(px * 1.7 + floor(fT * 14.)) > .9) { gl_FragColor = vec4(vec3(2.1, 2.1, 2.3), 1.); return; }
      }
      if (n2 > .5 && hash(px + floor(fT * 9.)) > .55) { gl_FragColor = vec4(srgbToLin(formCol) * 1.5, 1.); return; }
      discard;
    }
    if (lookOut) {
      float n = max(max(alphaAt(vUv+vec2(uTexel.x,0.)), alphaAt(vUv-vec2(uTexel.x,0.))), max(alphaAt(vUv+vec2(0.,uTexel.y)), alphaAt(vUv-vec2(0.,uTexel.y))));
      if (n < 0.5) discard;
      if (lk > 12.5) {
        vec4 rm = lkRim(lk, vec2(floor((vUv.x - vRect.x) / uTexel.x), floor((vRect.w - vUv.y) / uTexel.y)), lookPal(1.), lookPal(2.), lookPal(3.));
        if (rm.a < .5) discard;
        gl_FragColor = vec4(srgbToLin(rm.rgb), 1.);
        return;
      }
      bool ink = lk > 9.5 && lk < 10.5;
      vec3 oc = srgbToLin(lookPal(lk < 6.5 ? 3. : ink ? 0. : 2.));
      if (!ink) oc *= 1.6 * (0.75 + 0.25*sin(uTime*8.));
      gl_FragColor = vec4(oc, 1.);
      return;
    }
    if (invader) {
      float n1 = max(max(alphaAt(vUv+vec2(uTexel.x,0.)), alphaAt(vUv-vec2(uTexel.x,0.))), max(alphaAt(vUv+vec2(0.,uTexel.y)), alphaAt(vUv-vec2(0.,uTexel.y))));
      float n2 = max(max(alphaAt(vUv+vec2(2.*uTexel.x,0.)), alphaAt(vUv-vec2(2.*uTexel.x,0.))), max(alphaAt(vUv+vec2(0.,2.*uTexel.y)), alphaAt(vUv-vec2(0.,2.*uTexel.y))));
      if (max(n1, n2) < 0.5) discard;
      // Dashes of white that run around it over the rival's red: an outline no other Pokémon of the map wears.
      vec2 ipx = floor(vUv / uTexel);
      float dash = step(.62, fract((ipx.x + ipx.y) * .16 - uTime * 2.2));
      vec3 ic = mix(vec3(1., .13, .3), vec3(1.), dash) * (n1 > .5 ? 1.75 : 1.15) * (.82 + .18 * sin(uTime * 9.));
      gl_FragColor = vec4(ic, 1.);
      return;
    }
    if (outline > 0.5) {
      float n = max(max(alphaAt(vUv+vec2(uTexel.x,0.)), alphaAt(vUv-vec2(uTexel.x,0.))), max(alphaAt(vUv+vec2(0.,uTexel.y)), alphaAt(vUv-vec2(0.,uTexel.y))));
      if (n < 0.5) discard;
      vec3 oc = outline < 1.5 ? vec3(1.,.85,.2) : outline < 2.5 ? vec3(1.,.15,.1) : outline < 3.5 ? vec3(1.) : outline < 4.5 ? vec3(.3,1.,1.)
        : outline > 7.5 ? vec3(.35,1.,.4) : outline > 6.5 ? vec3(.85,.35,1.) : 0.6 + 0.4*cos(uTime*4. + vUv.y*40. + vec3(0., 2.1, 4.2));
      float pulse = 0.75 + 0.25*sin(uTime*8.);
      gl_FragColor = vec4(oc * (outline < 3.5 && outline > 2.5 ? 1. : 1.6*pulse), 1.);
      return;
    }
    discard;
  }
  // Dissolve (death): vFx.y in [0..1].
  float diss = vFx.y;
  if (diss > 0.) {
    float n = hash(floor(vUv / uTexel));
    if (n < diss) discard;
    if (n < diss + 0.12) { gl_FragColor = vec4(vec3(1.,.95,.7)*2.2, 1.); return; }
  }
  if (lk > 0.5) {
    vec2 xy = vec2(floor((vUv.x - vRect.x) / uTexel.x), floor((vRect.w - vUv.y) / uTexel.y));
    float ed = 0.;
    if (lk > 12.5) {
      vec2 tx = uTexel;
      float n1 = min(min(alphaAt(vUv + vec2(tx.x, 0.)), alphaAt(vUv - vec2(tx.x, 0.))), min(alphaAt(vUv + vec2(0., tx.y)), alphaAt(vUv - vec2(0., tx.y))));
      float n2 = min(min(alphaAt(vUv + vec2(2. * tx.x, 0.)), alphaAt(vUv - vec2(2. * tx.x, 0.))), min(alphaAt(vUv + vec2(0., 2. * tx.y)), alphaAt(vUv - vec2(0., 2. * tx.y))));
      ed = n1 < .5 ? 2. : n2 < .5 ? 1. : 0.;
    }
    col = srgbToLin(lookColor(lk, linToSrgb(col), xy, ed, lookPal(0.), lookPal(1.), lookPal(2.), lookPal(3.)));
  }
  if (fHue >= 0.) col = hueShift(col, fHue);
  if (fTint >= 0.) col = srgbToLin(shinyTint(linToSrgb(col), fTint));
  // Formas Máximas: giants glow red / in their colour with energy climbing the body; a mega gets a pearly prismatic sheen instead.
  if (formMode > .5) {
    vec2 tx = uTexel, px = floor(vUv / tx);
    float e1 = min(min(alphaAt(vUv+vec2(tx.x,0.)), alphaAt(vUv-vec2(tx.x,0.))), min(alphaAt(vUv+vec2(0.,tx.y)), alphaAt(vUv-vec2(0.,tx.y))));
    float e2 = min(min(alphaAt(vUv+vec2(2.*tx.x,0.)), alphaAt(vUv-vec2(2.*tx.x,0.))), min(alphaAt(vUv+vec2(0.,2.*tx.y)), alphaAt(vUv-vec2(0.,2.*tx.y))));
    float rim = e1 < .5 ? 1. : e2 < .5 ? .45 : 0.;
    vec3 fl = srgbToLin(formCol);
    if (formMode < 2.5) {
      float band = smoothstep(.82, 1., fract(px.y * .05 - fT * 1.1 + sin(px.x * .2) * .15));
      // Kept light inside: the sprite must stay clean and readable, the energy lives on the outline (outside branch).
      float bone = formMode > 1.5 ? step(.994, hash(px + floor(fT * 8.))) : 0.;
      col = mix(col, col * vec3(1.12, .86, .9), .06) + fl * (rim * .5 + band * .1) + vec3(bone * .35);
    } else {
      // Mega: the colours of its stone slide over the body like on a pearl; a bright streak crosses it now and then and a few glints sparkle.
      vec3 pearl = srgbToLin(.62 + .38 * cos(fT * 2. + (px.x + px.y) * .05 + vec3(0., 2.1, 4.2)));
      float sweep = smoothstep(.93, 1., fract((px.x + px.y) * .02 - fT * .45));
      float glint = step(.993, hash(px + floor(fT * 6.)));
      // A mega with no sheet of its own (vTint.rgb is its accent, black when it has one) is nudged towards its stone's colour.
      // Bands of that colour climb the body and its edge is lit with it (it has no new silhouette to show, so the energy carries the form).
      if (max(vTint.r, max(vTint.g, vTint.b)) > .01) {
        vec3 ac = srgbToLin(vTint.rgb);
        float band = smoothstep(.8, 1., fract(px.y * .045 - fT * .9 + sin(px.x * .2) * .15));
        col = mix(col, col * (ac * 1.6 + .25), .3) + ac * (.03 + band * .16 + rim * .35);
      }
      col = col * 1.05 + pearl * (rim * .3 + .04) + vec3(sweep * .35 + glint * .8);
    }
  }
  if (shinyHue >= 0.) col = hueShift(col, shinyHue);
  if (tintHue >= 0.) col = srgbToLin(shinyTint(linToSrgb(col), tintHue));
  col *= uLight;
  // Status tint: rgb multiplier with strength in w. w over 1: the Aspecto Espectral (spectralTint), a pale violet ghost
  // whatever the species' colours, like SPECTRAL_FILTER in the menus (a multiplier left a green Bulbasaur green).
  if (tintW > 1.) {
    float l = dot(col, vec3(.299, .587, .114));
    col = mix(col, l * vec3(1.1, .78, 1.75) * 1.3 + vec3(.05, .025, .11), tintW - 1.);
  } else col = mix(col, col * vTint.rgb * 1.4 + vTint.rgb*0.12, tintW);
  // Bottom shading for grounding.
  col *= mix(0.82, 1.05, smoothstep(0.0, 0.5, vLocal.y));
  // Hit flash.
  col = mix(col, vec3(1.), vFx.x);
  float fog = smoothstep(uFogNear, uFogFar, vFogDepth);
  col = mix(col, uFogColor, fog);
  gl_FragColor = vec4(col, 1.);
}`,$i=`#define SAFE_LOOKS
`+Qi,ea=!1,ta=new Set;function na(){if(!ea){ea=!0;for(let e of ta)e.fragmentShader=$i,e.needsUpdate=!0}}function ra(e){return ia[e]??.22+e*.618034%1*.56}var ia={3:.486},aa=.995,oa={145:aa,12:335/360,74:45/360,75:30/360,81:40/360,82:40/360,86:35/360,87:35/360,95:95/360,101:280/360,104:110/360,105:110/360,111:22/360,112:22/360,150:145/360};function sa(e,t){let n=oa[e];return n===void 0?t+Math.min(.99,ra(e)):(t===5?13:t===9?11:12)+Math.min(.99,n)}function ca(e){let t=oa[e];return t===void 0?-(1+Math.min(.99,ra(e))):-(10+Math.min(.99,t))}var la=(e,t=!1)=>sa(e,t?10:9),ua=2e4,da=3e4,fa=4e4,pa=e=>e>=3e4&&e<4e4&&e-3e4<100?fa+e-da:null,ma=e=>pe.formSprites.ids[e]??null,ha=new Set([50,51]),ga=class{askAux(){if(this.auxState)return;let e=d(this.sid);!e||this.fallback?this.auxState=3:(this.auxState=1,Bi(m(f(e,this.sid))).then(e=>{let t=new x(e);t.magFilter=E,t.minFilter=E,t.generateMipmaps=!1,t.colorSpace=``,t.needsUpdate=!0,this.material.uniforms.uAux.value=t,this.auxState=2}))}reliefReady(){return this.auxState||this.askAux(),this.auxState===2}constructor(e,t,n,r=64,i,a=!1){o(this,`id`,void 0),o(this,`mesh`,void 0),o(this,`meta`,void 0),o(this,`ready`,!1),o(this,`count`,0),o(this,`cap`,void 0),o(this,`aPos`,void 0),o(this,`aSize`,void 0),o(this,`aUV`,void 0),o(this,`aFx`,void 0),o(this,`aTint`,void 0),o(this,`aLook`,void 0),o(this,`foot`,{foot:6,top:-14,width:20}),o(this,`lunge`,new Map),o(this,`surfaceWalk`,void 0),o(this,`fallback`,!1),o(this,`material`,void 0),o(this,`last`,{a:null,f:0,row:0,px:Di,y:0}),o(this,`auxState`,0),o(this,`standIn`,void 0),o(this,`cancelLoad`,void 0),o(this,`url`,``),o(this,`sid`,void 0),o(this,`lastUse`,$),o(this,`drawn`,!1),this.id=e;let s=!i&&e>=4e4,c=!i&&e>=3e4,l=!i&&!c&&e>=2e4;this.sid=l?e-ua:s?e-fa+da:e,this.meta=i?{w:i.width,h:i.height}:pe.sprites[this.sid]??{w:96,h:96,fallback:`front/${this.sid}.png`},this.fallback=!this.meta.anims,this.cap=r;let u=new oe(1,1);u.translate(0,.5,0);let d=new x;this.material=new ne({vertexShader:Zi,fragmentShader:ea?$i:Qi,uniforms:{map:{value:d},uTexel:{value:new v(1/256,1/256)},uLean:{value:.35},uLookPal:Wi,uAux:{value:Ji},uFogColor:n.uFogColor,uFogNear:n.uFogNear,uFogFar:n.uFogFar,uLight:n.uLight,uTime:n.uTime}}),ta.add(this.material),this.mesh=new ee(u,this.material,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.count=0,this.allocate(r,u),t.add(this.mesh),i?this.use(i,new g(i)):this.load(this.url=m(this.fallback?this.meta.fallback??`front/${this.sid}.png`:`${s?`pmd-forms-shiny`:c?`pmd-forms`:l?`pmd-shiny`:`pmd`}/${this.sid}.png`),a)}get bytes(){return this.ready?this.meta.w*this.meta.h*4:0}urgent(){!this.ready&&this.url&&Bi(this.url)}load(e,t=!1){let n=!1;this.cancelLoad=()=>{n=!0},Bi(e,t).then(e=>{if(n)return;let t=new x(e);t.needsUpdate=!0,this.use(e,t)})}use(e,t){t.magFilter=E,t.minFilter=E,t.generateMipmaps=!1,t.colorSpace=ie,this.material.uniforms.map.value=t,this.meta.w=e.width,this.meta.h=e.height,this.material.uniforms.uTexel.value.set(1/e.width,1/e.height),this.measure(e),this.ready=!0}allocate(e,t){this.aPos=new S(new Float32Array(e*3),3).setUsage(y),this.aSize=new S(new Float32Array(e*2),2).setUsage(y),this.aUV=new S(new Float32Array(e*4),4).setUsage(y),this.aFx=new S(new Float32Array(e*4),4).setUsage(y),this.aTint=new S(new Float32Array(e*4),4).setUsage(y),this.aLook=new S(new Float32Array(e*2),2).setUsage(y),t.setAttribute(`iPos`,this.aPos),t.setAttribute(`iSize`,this.aSize),t.setAttribute(`iUV`,this.aUV),t.setAttribute(`iFx`,this.aFx),t.setAttribute(`iTint`,this.aTint),t.setAttribute(`iLook`,this.aLook)}grow(){let e=this.cap*2,t=this.mesh,n=t.geometry,r=[this.aPos,this.aSize,this.aUV,this.aFx,this.aTint,this.aLook];this.allocate(e,n);let i=[this.aPos,this.aSize,this.aUV,this.aFx,this.aTint,this.aLook];r.forEach((e,t)=>i[t].array.set(e.array));let a=new ee(n,this.material,e);a.frustumCulled=!1,a.renderOrder=1,t.parent?.add(a),t.parent?.remove(t),t.dispose(),this.mesh=a,this.cap=e}measure(e){let t=document.createElement(`canvas`);try{let n=this.anim(`walk`);t.width=n.fw,t.height=n.fh;let r=t.getContext(`2d`,{willReadFrequently:!0});r.drawImage(e,0,n.y,n.fw,n.fh,0,0,n.fw,n.fh);let i=r.getImageData(0,0,n.fw,n.fh).data,a=0,o=n.fh,s=n.fw,c=0;for(let e=0;e<n.fh;e++)for(let t=0;t<n.fw;t++)i[(e*n.fw+t)*4+3]>128&&(e>a&&(a=e),e<o&&(o=e),t<s&&(s=t),t>c&&(c=t));a>o&&(this.foot={foot:a+1-n.fh/2,top:o-n.fh/2,width:c-s+1});for(let i of[`attack`,`hurt`]){let a=this.anim(i);if(!this.meta.anims||a===n)continue;let o=Math.max(1,a.rows),s=new Int16Array(o*a.n).fill(-999);t.width=a.fw*a.n,t.height=a.fh*o,r.clearRect(0,0,t.width,t.height),r.drawImage(e,0,a.y,a.fw*a.n,a.fh*o,0,0,a.fw*a.n,a.fh*o);let c=t.width,l=r.getImageData(0,0,c,t.height).data;for(let e=0;e<o;e++)for(let t=0;t<a.n;t++){let n=-1;for(let r=a.fh-1;r>=0&&n<0;r--)for(let i=0;i<a.fw;i++)if(l[((e*a.fh+r)*c+t*a.fw+i)*4+3]>128){n=r;break}n>=0&&(s[e*a.n+t]=n+1-a.fh/2)}this.lunge.set(i,s)}}catch{}finally{t.width=t.height=0}}anim(e){let t=this.meta;return e===`walk`&&ha.has(this.sid)&&t.anims?.idle?this.surfaceWalk??={...t.anims.idle,d:t.anims.idle.d.map(()=>8)}:t.anims?t.anims[e]??t.anims.walk:{y:0,fw:t.w,fh:t.h,n:1,rows:1,d:[60]}}bodyHeight(e=1){return(this.foot.foot-this.foot.top)*(this.fallback?Oi:Di)*e}bodyWidth(e=1){return this.foot.width*(this.fallback?Oi:Di)*e}begin(){this.count=0}push(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0,d=1,f=1,p=1,m=0,h=!1,g=0){if(!this.ready){this.standIn?.push(e,t+Math.abs(Math.sin(performance.now()/160))*.25*o,n,`idle`,0,0,o,s,c,l,0,d,f,p,m);return}this.count>=this.cap&&this.grow(),(g&63)===Ei&&!this.reliefReady()&&(g=0);let _=this.anim(r),v=_._tot;v===void 0&&(v=_.d.reduce((e,t)=>e+t,0)||1,_._tot=v);let ee=h?Math.min(v-1,Math.floor(i*v)):Math.floor(i*60)%v,y=0;for(;y<_.n-1&&ee>=_.d[y];)ee-=_.d[y],y++;let b=_.rows>1?a:0,x=this.meta.w,S=this.meta.h,C=y*_.fw/x,te=(y+1)*_.fw/x,ne=1-(_.y+b*_.fh)/S,re=1-(_.y+(b+1)*_.fh)/S;if(this.fallback&&(a===1||a===2||a===3)){let e=C;C=te,te=e}let w=(this.fallback?Oi:Di)*o,T=this.count++,ie=r===`attack`||r===`hurt`?this.lunge.get(r):void 0,ae=ie?ie[b*_.n+y]:-999,oe=_.fh/2-Math.max(this.foot.foot,ae),E=this.aPos.array;E[T*3]=e,E[T*3+1]=t-oe*w,E[T*3+2]=n;let se=this.aSize.array;se[T*2]=_.fw*w,se[T*2+1]=_.fh*w;let ce=this.aUV.array;ce[T*4]=C,ce[T*4+1]=re,ce[T*4+2]=te,ce[T*4+3]=ne;let le=this.aFx.array;le[T*4]=s,le[T*4+1]=c,le[T*4+2]=l,le[T*4+3]=u;let ue=this.aTint.array;ue[T*4]=d,ue[T*4+1]=f,ue[T*4+2]=p,ue[T*4+3]=m;let de=this.aLook.array;de[T*2]=g&63,de[T*2+1]=g>>6;let fe=this.last;fe.a=_,fe.f=y,fe.row=b,fe.px=w,fe.y=E[T*3+1]}end(){if(this.mesh.count=this.count,this.mesh.visible=this.count>0,!this.count)return;this.drawn=!0,this.lastUse=$;let e=this.count,t=this.aPos;t.clearUpdateRanges(),t.addUpdateRange(0,e*3),t.needsUpdate=!0,t=this.aSize,t.clearUpdateRanges(),t.addUpdateRange(0,e*2),t.needsUpdate=!0,t=this.aUV,t.clearUpdateRanges(),t.addUpdateRange(0,e*4),t.needsUpdate=!0,t=this.aFx,t.clearUpdateRanges(),t.addUpdateRange(0,e*4),t.needsUpdate=!0,t=this.aTint,t.clearUpdateRanges(),t.addUpdateRange(0,e*4),t.needsUpdate=!0,t=this.aLook,t.clearUpdateRanges(),t.addUpdateRange(0,e*2),t.needsUpdate=!0}dispose(){this.cancelLoad?.(),this.auxState===2&&this.material.uniforms.uAux.value.dispose(),this.mesh.parent?.remove(this.mesh),this.mesh.dispose(),this.mesh.geometry.dispose(),ta.delete(this.material),this.material.dispose(),this.material.uniforms.map.value?.dispose()}},_a=e=>[1,1,1,1+e],va=class{constructor(e,t=4096){o(this,`cap`,void 0),o(this,`mesh`,void 0),o(this,`a`,void 0),o(this,`count`,0),this.cap=t;let n=new oe(1,1).rotateX(-Math.PI/2);this.a=new S(new Float32Array(t*4),4).setUsage(y),n.setAttribute(`iS`,this.a);let r=new ne({transparent:!1,depthWrite:!1,blending:5,blendSrc:204,blendDst:205,vertexShader:`attribute vec4 iS; varying vec2 vUv; varying float vA; void main(){ vUv = uv; vA = iS.w; vec3 p = vec3(position.x*iS.w, 0., position.z*iS.w*0.6) + iS.xyz + vec3(0.,0.06,0.); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec2 vUv; void main(){ float d = length(vUv-0.5)*2.; float a = smoothstep(1.,0.3,d)*0.38; gl_FragColor = vec4(0.05,0.05,0.12,a); }`});this.mesh=new ee(n,r,t),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=.5,e.add(this.mesh)}begin(){this.count=0}push(e,t,n,r){if(this.count>=this.cap)return;let i=this.count++,a=this.a.array;a[i*4]=e,a[i*4+1]=t,a[i*4+2]=n,a[i*4+3]=r}end(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.a.clearUpdateRanges(),this.a.addUpdateRange(0,this.count*4),this.a.needsUpdate=!0}},$=0,ya=class{constructor(e,t){o(this,`scene`,void 0),o(this,`shared`,void 0),o(this,`batches`,new Map),o(this,`shadows`,void 0),o(this,`camRight`,new _),o(this,`camFwd`,new _),o(this,`camUpTmp`,new _),o(this,`standIn`,void 0),o(this,`mythic`,void 0),o(this,`lastTrim`,0),o(this,`live`,null),o(this,`pv`,new C),o(this,`frustum`,new b),o(this,`sph`,new ce),this.scene=e,this.shared=t,this.mythic=new Ti(e,t),this.shadows=new va(e),this.standIn=new ga(-1,e,t,64,ba())}get(e,t=!1){let n=this.batches.get(e);return n?t||n.urgent():(n=new ga(e,this.scene,this.shared,64,void 0,t),n.standIn=this.standIn,this.batches.set(e,n)),t||(n.lastUse=$),n}trim(e=15e3,t=H?15e7:44e7,n=2500,r){let i=0,a=[],o=this.live?.();for(let t of this.batches.values())i+=t.bytes,t.ready&&$-t.lastUse>=Math.max(e,n)&&!o?.has(t.id)&&!r?.has(t.id)&&a.push(t);if(i<=t)return;let s=t*.85;a.sort((e,t)=>e.lastUse-t.lastUse);for(let e of a){if(i<=s)break;i-=e.bytes,this.batches.delete(e.id),e.dispose(),Mi.delete(e.url)}}makeRoom(e,t=.7){let n=this.batches.get(e);n&&(n.lastUse=$),this.trim(2500,(H?15e7:44e7)*t)}retain(e){for(let t of e){let e=this.batches.get(t);e&&(e.lastUse=$)}this.trim(0,(H?15e7:44e7)*.5,0,new Set(e))}preload(e,t=!1){let n=H?12e7:32e7,r=0;if(t)for(let e of this.batches.values())r+=e.ready?e.bytes:8e6;for(let i of e){if(t&&!this.batches.has(i)){if(r+8e6>n)continue;r+=8e6}this.get(i,t)}}readyCount(e){let t=0;for(let n of e)this.get(n).ready&&t++;return t}begin(e){let t=performance.now();if($>0&&t-$>2e3){let e=t-$;for(let t of this.batches.values())t.lastUse+=e;this.lastTrim+=e}$=t,$-this.lastTrim>4e3&&(this.lastTrim=$,this.trim()),e.updateMatrixWorld(),this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.pv),e.matrixWorld.extractBasis(this.camRight,this.camUpTmp,this.camFwd),this.camFwd.negate(),this.camFwd.y=0,this.camFwd.normalize(),this.camRight.y=0,this.camRight.normalize();for(let e of this.batches.values())e.begin();this.standIn.begin(),this.shadows.begin(),this.mythic.begin(e)}end(){for(let e of this.batches.values())e.end();this.standIn.end(),this.shadows.end(),this.mythic.end()}visible(e,t,n,r){return this.sph.center.set(e,t,n),this.sph.radius=r,this.frustum.intersectsSphere(this.sph)}dirRow(e,t){let n=e*this.camRight.x+t*this.camRight.z,r=e*this.camFwd.x+t*this.camFwd.z,i=Math.atan2(n,-r);return(Math.round(i/(Math.PI/4))%8+8)%8}clear(){for(let e of this.batches.values())e.dispose();this.batches.clear(),this.standIn.begin(),this.standIn.end(),this.mythic.clear()}};function ba(){let e=[`.....kkkkkk.....`,`...kkrrrrrrkk...`,`..krrrrrrrrwwk..`,`.krrrrrrrrrrwwk.`,`.krrrrrrrrrrrwk.`,`krrrrrrrrrrrrrrk`,`krrrrrkkkkrrrrrk`,`kkkkkkwwwwkkkkkk`,`kkkkkkwwwwkkkkkk`,`kwwwwwkkkkwwwwwk`,`kwwwwwwwwwwwwwgk`,`.kwwwwwwwwwwwgk.`,`.kwwwwwwwwwwggk.`,`..kgwwwwwwwggk..`,`...kkggggggkk...`,`.....kkkkkk.....`],t={k:`#1d1b2a`,r:`#e8433a`,w:`#f4f1ea`,g:`#b9b4ad`},n=document.createElement(`canvas`);n.width=n.height=48;let r=n.getContext(`2d`);return e.forEach((e,n)=>[...e].forEach((e,i)=>{t[e]&&(r.fillStyle=t[e],r.fillRect(i*3,n*3,3,3))})),n}export{ht as $,er as A,Te as At,Zn as B,si as C,je as Ct,Qn as D,M as Dt,ir as E,A as Et,Dn as F,xn as G,On as H,or as I,Rt as J,Sn as K,ur as L,Xn as M,pe as Mt,sr as N,dr as O,j as Ot,rr as P,qt as Q,kn as R,ii as S,De as St,fr as T,xe as Tt,Fn as U,H as V,B as W,Jt as X,wt as Y,Vt as Z,ra as _,me as _t,aa as a,Ht as at,na as b,Ae as bt,ga as c,at as ct,ma as d,Ut as dt,Gt as et,Li as f,tt as ft,ca as g,ye as gt,sa as h,Se as ht,Di as i,L as it,ar as j,fe as jt,Yn as k,Le as kt,ya as l,Qt as lt,Yi as m,D as mt,fa as n,yn as nt,oa as o,dt as ot,qi as p,_e as pt,Kt as q,da as r,ft as rt,va as s,Ye as st,ua as t,vn as tt,pa as u,rt as ut,la as v,Oe as vt,ui as w,we as wt,pr as x,Ee as xt,_a as y,ke as yt,In as z};