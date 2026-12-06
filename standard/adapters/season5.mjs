// Reuse original Season 5 components/rules. Only storage, offline eligibility
// and website-only calls change; no hand-written replacement reward catalog.
import path from "node:path";
import {ast,nodesOf,maybeName,literal,one,edits} from "../../scripts/source.ts";
const prop=(node,key)=>node?.properties?.find(value=>maybeName(value.key)===key)?.value;
const has=(node,value)=>[...nodesOf(node,"Literal"),...nodesOf(node,"TemplateLiteral")]
  .some(item=>literal(item)===value);
const contains=(node,value)=>[...nodesOf(node,"Literal"),...nodesOf(node,"TemplateLiteral")]
  .some(item=>typeof literal(item)==="string"&&literal(item).includes(value));
const declarations=tree=>tree.body.flatMap(node=>node.type==="VariableDeclaration"?node.declarations:[]);
const fragment=(source,changes,prefix,suffix)=>edits(prefix+source+suffix,
  changes.map(change=>({...change,start:change.start+prefix.length,end:change.end+prefix.length})))
  .slice(prefix.length,-suffix.length);

export function patchSeason5Features(files,pristine) {
  const menus=one([...pristine].filter(([name])=>/^assets\/menus-.*\.js$/.test(name)),"Season 5 menus");
  const menuSource=menus[1].toString(),menuTree=ast(menuSource);
  const functions=menuTree.body.filter(node=>node.type==="FunctionDeclaration");
  const home=one(functions.filter(node=>has(node,"mm-tiles")),"Season 5 homepage");
  const app=maybeName(home.params[0]);
  const meta=one(nodesOf(home,"VariableDeclarator",node=>node.init?.type==="MemberExpression"&&
    maybeName(node.init.object)===app&&maybeName(node.init.property)==="meta"),"homepage Meta alias").id.name;
  const profile=one(nodesOf(home,"VariableDeclarator",node=>node.init?.type==="MemberExpression"&&
    maybeName(node.init.object)===meta&&maybeName(node.init.property)==="profile"),"homepage profile alias").id.name;
  const item=one(nodesOf(home,"VariableDeclarator",node=>node.init?.type==="ArrowFunctionExpression"&&
    node.init.params.length===7&&contains(node.init,"mm-item ")),"original menu button factory").id.name;
  const tile=one(nodesOf(home,"VariableDeclarator",node=>node.init?.type==="ArrowFunctionExpression"&&
    has(node.init,"tile")&&has(node.init,"--n")),"original section tile factory");
  const pass=one(nodesOf(home,"VariableDeclarator",node=>node.init?.type==="CallExpression"&&
    nodesOf(node.init,"ImportExpression",value=>/^\.\/pass-/.test(literal(value.source)??"")).length),
  "original Battle Pass home card").init;
  const daycare=one(nodesOf(home,"ConditionalExpression",node=>
    nodesOf(node.consequent,"ImportExpression",value=>/^\.\/daycare-/.test(literal(value.source)??"")).length),
  "original Nursery home card");
  const daily=one(functions.filter(node=>contains(node,"tr-daily")),"original daily reward header button");
  const loginAuto=one(functions.filter(node=>node.end-node.start<2000&&
    nodesOf(node,"CallExpression",call=>maybeName(call.callee.property)==="loginState").length===2&&
    nodesOf(node,"CallExpression",call=>maybeName(call.callee.property)==="setTimeout").length>0),
  "original daily reward auto-open scheduler");
  const intro=one(functions.filter(node=>contains(node,"si-modal")),"original season introduction");
  const introClose=one(nodesOf(intro,"FunctionDeclaration").filter(node=>node!==intro&&
    nodesOf(node,"CallExpression",call=>maybeName(call.callee.property)==="removeEventListener").length===0&&
    has(node,"out")),"season introduction close handler");
  const introMarker=one(intro.body.body.filter(node=>node.type==="ExpressionStatement"&&
    node.expression.type==="CallExpression"&&node.expression.arguments.length===1&&
    maybeName(node.expression.arguments[0])===maybeName(intro.params[1]?.left)),
  "device-global season introduction marker");
  const starterGates=home.body.body.filter(node=>node.type==="IfStatement"&&
    ["starter","starterJ","starterH"].some(key=>
      nodesOf(node.test,"MemberExpression",member=>maybeName(member.property)===key).length));
  if(starterGates.length!==3)throw Error("Review all three original regional starter gates.");
  const starters=starterGates.map(node=>fragment(menuSource.slice(node.start,node.end),
    nodesOf(node,"ReturnStatement").map(value=>({start:value.start-node.start,end:value.end-node.start,text:"return true;"})),
    "function __starter(){","}"));

  let code=files.get(menus[0]).toString(),tree=ast(code);
  const introNow=one(tree.body.filter(node=>node.type==="FunctionDeclaration"&&node.id.name===intro.id.name),"offline season introduction");
  const closeNow=one(nodesOf(introNow,"FunctionDeclaration").filter(node=>node.id?.name===introClose.id.name),"offline season close handler");
  const markNow=one(introNow.body.body.filter(node=>node.type==="ExpressionStatement"&&
    node.expression.type==="CallExpression"&&node.expression.callee.name===introMarker.expression.callee.name),
  "offline season marker");
  const season=maybeName(introNow.params[1]?.left),introApp=maybeName(introNow.params[0]);
  const closeBody=code.slice(closeNow.body.start+1,closeNow.body.end-1);
  const changes=[
    {...markNow,text:";"},
    {start:introNow.body.start+1,end:introNow.body.start+1,text:"let __standardIntroClosing=false;"},
    {...closeNow,text:`async function ${closeNow.id.name}(){
      if(__standardIntroClosing)return false;__standardIntroClosing=true;
      try{await ${introApp}.backend.ackSeasonIntro(${season});${closeBody}
        setTimeout(()=>globalThis.PokeBonkLatestHome.schedule(${introApp}),220);
        return true;
      }catch(error){${introApp}.notice("Could not save this notice: "+error.message);return false}
      finally{__standardIntroClosing=false}
    }`},
  ];
  // The original daily scheduler waits for the website's tutorial marker.
  // Our homepage scheduler has already waited for the native per-profile
  // guide/name setup, so do not leave it waiting for a never-written web key.
  const loginNow=one(tree.body.filter(node=>node.type==="FunctionDeclaration"&&
    node.id.name===loginAuto.id.name),"offline daily reward scheduler");
  const loginApp=maybeName(loginNow.params[0]);
  const tutorialGate=one(nodesOf(loginNow,"CallExpression",node=>node.callee.type==="Identifier"&&
    node.arguments.length===1&&node.arguments[0].type==="MemberExpression"&&
    maybeName(node.arguments[0].object)===loginApp&&maybeName(node.arguments[0].property)==="meta"),
  "website tutorial completion gate");
  changes.push({...tutorialGate,text:"false"});
  // Expedition's archived event has a separate illustrated hero instead of
  // the tower's shared event sidebar. Do not show its synthetic availability
  // horizon as a millions-of-days countdown.
  const archivedClock=one(nodesOf(tree,"CallExpression",node=>
    has(prop(node.arguments[1],"class"),"exv-when")),"archived Expedition event clock");
  const clockLabel=archivedClock.arguments.at(-1);
  if(clockLabel?.type!=="Identifier")throw Error("Review the archived Expedition clock label.");
  changes.push({...clockLabel,text:'"Offline · no deadline"'});
  const more=one(nodesOf(introNow,"CallExpression",node=>has(prop(node.arguments[1],"class"),"btn blue small si-more")),"season news button");
  const moreClick=prop(more.arguments[1],"onclick");
  changes.push({...moreClick,text:`async()=>{if(await ${closeNow.id.name}())globalThis.PokeBonkOfflineUI.history()}`});
  const newsLabel=one(nodesOf(more,"CallExpression",node=>literal(node.arguments[0])==="Leer la noticia completa"),"season news label");
  changes.push({...newsLabel,text:'"Offline update history"'});
  const introData=one(declarations(tree).filter(node=>node.init?.type==="ArrayExpression"&&
    node.init.elements.some(row=>literal(prop(row,"season"))===5&&prop(row,"pages"))),"season introduction page catalog");
  const season5=one(introData.init.elements.filter(row=>literal(prop(row,"season"))===5),"Season 5 presentation");
  const pages=prop(season5,"pages")?.body;
  if(pages?.type!=="ArrayExpression")throw Error("Unsupported Season 5 introduction pages.");
  const rows=pages.elements.filter(row=>!has(row,"Incursiones de clan"));
  const pageText=rows.map(row=>{
    let source=code.slice(row.start,row.end),local=[];
    for(const call of nodesOf(row,"CallExpression",node=>has(node,"Las clasificaciones empiezan **de cero**: todos a la vez.")))
      local.push({start:call.start-row.start,end:call.end-row.start,text:'"Your offline progress and personal records are kept."'});
    const chips=nodesOf(row,"ArrayExpression",node=>node.elements.some(value=>contains(value,"Torneo semanal en el Versus")));
    for(const list of chips)local.push({start:list.start-row.start,end:list.end-row.start,
      text:"["+list.elements.filter(value=>!contains(value,"Torneo semanal en el Versus"))
        .map(value=>code.slice(value.start,value.end)).join(",")+"]"});
    return fragment(source,local,"(",")");
  });
  changes.push({...pages,text:"["+pageText.join(",")+"]"});
  code=edits(code,changes);
  code+=`
const __standardSeasonPending=new WeakMap(),__standardSeasonRefresh=new WeakMap(),__standardSeasonScreen=new WeakMap();
globalThis.PokeBonkLatestHome=Object.freeze({
  starter(${app}){const ${meta}=${app}.meta,${profile}=${meta}.profile;${starters.join("\n")}return false},
  pass(${app},${item}){const ${meta}=${app}.meta;return ${menuSource.slice(pass.start,pass.end)}},
  daycare(${app},${item}){const ${meta}=${app}.meta;const ${tile.id.name}=${menuSource.slice(tile.init.start,tile.init.end)};return ${menuSource.slice(daycare.start,daycare.end)}},
  daily(app,refresh){return ${daily.id.name}(app,refresh)},
  intro(app){return ${intro.id.name}(app,5)},
  schedule(app,refresh){
    if(refresh)__standardSeasonRefresh.set(app,refresh);
    if(__standardSeasonPending.has(app)){
      if(__standardSeasonScreen.get(app)===app.screen)return;
      clearTimeout(__standardSeasonPending.get(app));__standardSeasonPending.delete(app);
    }
    const screen=app.screen;
    __standardSeasonScreen.set(app,screen);
    const step=()=>{
      __standardSeasonPending.delete(app);
      if(app.run||app.screen!==screen||!screen?.classList.contains("mm"))return;
      const busy=document.querySelector(".season-modal,.wipe,.tour,.sv-card,.modal-back,.pb-guide,.offline-modal");
      if(busy||app.backend.state.onboarding?.trainerGuide!==1||app.backend.state.onboarding?.playerName!==1){
        __standardSeasonPending.set(app,setTimeout(step,1000));return;
      }
      if(!app.backend.hasSeenSeasonIntro(5))${intro.id.name}(app,5);
      else ${loginAuto.id.name}(app,__standardSeasonRefresh.get(app)??(()=>{}));
    };
    __standardSeasonPending.set(app,setTimeout(step,1200));
  }
});\n`;
  ast(code);files.set(menus[0],Buffer.from(code));

  const metaOwner=one([...pristine].filter(([name,bytes])=>name.endsWith(".js")&&
    bytes.toString().includes("loginState(){")&&bytes.toString().includes("daycareAct(")),
  "current Meta progression facade");
  const metaTree=ast(metaOwner[1].toString());
  const methods=nodesOf(metaTree,"MethodDefinition");
  const references=[];
  for(const [method,alias]of [["loginState","loginState"],["claimLogin","claimLogin"],
    ["passState","passState"],["claimPass","claimPass"],["claimBond","claimBond"],
    ["daycare","daycareState"],["daycareAct","daycareActions"],["archiveRelic","archiveRelic"]]){
    const owner=one(methods.filter(node=>maybeName(node.key)===method),"original "+method+" facade");
    const call=one(nodesOf(owner,"CallExpression",node=>node.callee.type==="Identifier"),method+" rule call");
    const imported=one(metaTree.body.filter(node=>node.type==="ImportDeclaration").flatMap(node=>
      node.specifiers.filter(value=>value.local.name===call.callee.name).map(specifier=>({node,specifier}))),method+" rule import");
    const name=path.posix.normalize(path.posix.join(path.posix.dirname(metaOwner[0]),literal(imported.node.source)));
    references.push({alias,file:name,exported:maybeName(imported.specifier.imported)});
  }
  const chooser=one(functions.filter(node=>has(node,"sp-row")),"regional starter selector");
  const regionChoice=one(nodesOf(chooser,"VariableDeclarator",node=>node.init?.type==="ConditionalExpression"&&
    node.init.consequent.type==="Identifier"&&node.init.alternate?.type==="ConditionalExpression"&&
    node.init.alternate.consequent.type==="Identifier"&&node.init.alternate.alternate.type==="Identifier"),
  "three original starter catalogs").init;
  for(const [alias,binding]of [["kantoStarters",regionChoice.alternate.alternate.name],
    ["johtoStarters",regionChoice.alternate.consequent.name],["hoennStarters",regionChoice.consequent.name]]){
    const imported=one(menuTree.body.filter(node=>node.type==="ImportDeclaration").flatMap(node=>
      node.specifiers.filter(value=>value.local.name===binding).map(specifier=>({node,specifier}))),alias+" import");
    references.push({alias,file:path.posix.normalize(path.posix.join(path.posix.dirname(menus[0]),literal(imported.node.source))),
      exported:maybeName(imported.specifier.imported)});
  }
  files.set("offline/upstream-features.js",Buffer.from(references.map(ref=>
    `export {${ref.exported} as ${ref.alias}} from "../${ref.file}";`).join("\n")+"\n"));
  const login=references.find(ref=>ref.alias==="loginState");
  const loginCode=files.get(login.file).toString(),loginTree=ast(loginCode);
  const loginLocal=one(nodesOf(loginTree,"ExportSpecifier",node=>maybeName(node.exported)===login.exported),"login-state rule export");
  const loginFn=one(loginTree.body.filter(node=>node.type==="FunctionDeclaration"&&node.id.name===maybeName(loginLocal.local)),"login-state rule");
  const claimed=one(nodesOf(loginFn,"ConditionalExpression",node=>
    prop(node.consequent,"day")&&prop(node.consequent,"claimed")&&prop(node.consequent,"today")),
  "claimed-day high-water gate");
  const dayMatch=one(nodesOf(claimed.test,"BinaryExpression",node=>node.operator==="==="),"claimed calendar day comparison");
  files.set(login.file,Buffer.from(edits(loginCode,[{...dayMatch,text:
    loginCode.slice(dayMatch.left.start,dayMatch.left.end)+">="+loginCode.slice(dayMatch.right.start,dayMatch.right.end)}])));
}
