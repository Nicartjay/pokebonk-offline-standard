// Adapt the captured friendly Versus UI and live engine in place.
import {ast,nodesOf,maybeName,literal,one,edits} from "../../scripts/source.ts";
const has=(node,text)=>[...nodesOf(node,"Literal"),...nodesOf(node,"TemplateLiteral")].some(value=>literal(value)===text);
const prop=(node,key)=>node?.properties?.find(value=>maybeName(value.key)===key)?.value;
const cls=(node,name)=>has(prop(node.arguments?.[1],"class"),name);
const exported=(tree,key)=>maybeName(one(nodesOf(tree,"ExportSpecifier",node=>maybeName(node.exported)===key),key+" export").local);
const source=(files,predicate,role)=>one([...files].filter(([name,bytes])=>name.endsWith(".js")&&predicate(bytes.toString(),name)),role);

export function patchNativeVersus(files) {
  const [hubName,hubBytes]=source(files,(code,name)=>/^assets\/versus-/.test(name)&&code.includes("vs-stage"),"Versus hub");
  const hub=hubBytes.toString(),hubTree=ast(hub),hubEntry=exported(hubTree,"showVersus");
  const owner=one(hubTree.body.filter(node=>node.type==="FunctionDeclaration"&&node.id.name===hubEntry),"Versus home entry");
  const app=maybeName(owner.params[0]);
  const shell=one(nodesOf(owner,"CallExpression",node=>literal(node.arguments[1])==="vs-scr vs3d"),"Versus original screen shell").callee.name;
  const logo=one(nodesOf(owner,"CallExpression",node=>literal(node.arguments[0])==="md"),"Versus original logo").callee.name;
  const intro=one(hubTree.body.filter(node=>node.type==="FunctionDeclaration"&&has(node,"vsi-dots")),"Versus illustrated instructions").id.name;
  const identity=one(nodesOf(owner,"CallExpression",node=>literal(prop(node.arguments[1],"side"))==="me"&&
    literal(prop(node.arguments[1],"size"))===104),"Versus original player identity").callee.name;
  const back=owner.params[1]?.right?.body;
  if(back?.type!=="CallExpression")throw Error("Unsupported original Versus back action.");
  const tac=one(nodesOf(owner,"CallExpression",node=>cls(node,"vs-how vs-tacbtn")),"Versus tactics editor").arguments[1];
  const sceneImport=one(nodesOf(hubTree,"ImportDeclaration",node=>literal(node.source)?.includes("/versusfx-")),"Versus background import");
  const scene=one(sceneImport.specifiers.filter(node=>maybeName(node.imported)==="s"),"Versus scene setter").local.name;
  const replacement=`async function ${hubEntry}(${app}){
    ${scene}({mode:"lobby",mine:0,mineLook:null,foe:0,foeLook:null,foeBall:false});
    return globalThis.PokeBonkOfflineUI.versusHome(${app},{
      mount:(...content)=>${shell}(${app},"vs-scr vs3d offline-versus-home",...content),logo:()=>${logo}("md"),
      identity:${identity},back:()=>${hub.slice(back.start,back.end)},intro:()=>${intro}(${app}),
      tactics:${hub.slice(prop(tac,"onclick").start,prop(tac,"onclick").end)}
    });
  }`;
  let patched=edits(hub,[{...owner,text:replacement}]);
  // The final guide chapter is the public ranked service, not a friendly rule.
  const guide=one(hubTree.body.filter(node=>node.type==="FunctionDeclaration"&&has(node,"Sube por las medallas")),"Versus guide data");
  const guideArray=one(nodesOf(guide,"ArrayExpression",node=>node.elements.some(row=>has(row,"Sube por las medallas"))&&
    [8,9].includes(node.elements.length)),"Versus guide chapters");
  if(guideArray.elements.length===9&&!guideArray.elements.some(row=>has(row,"Un torneo cada semana, con copa")))
    throw Error("Review the added Versus guide chapter.");
  const guideText=hub.slice(guide.start,guide.end);
  const filtered=guideArray.elements.filter(row=>!has(row,"Sube por las medallas")&&
    !has(row,"Un torneo cada semana, con copa"));
  const changedGuide=edits(guideText,[{start:guideArray.start-guide.start,end:guideArray.end-guide.start,
    text:"["+filtered.map(row=>hub.slice(row.start,row.end)).join(",")+"]"}]);
  const after=ast(patched),guideNow=one(after.body.filter(node=>node.type==="FunctionDeclaration"&&node.id.name===guide.id.name),"offline guide function");
  patched=edits(patched,[{...guideNow,text:changedGuide}]);
  files.set(hubName,Buffer.from(patched+`\nglobalThis.PokeBonkOpenVersusHome=${hubEntry};\n`));

  const [roomName,roomBytes]=source(files,(code,name)=>/^assets\/versusroom-/.test(name)&&code.includes("vsr-stage"),"Versus private room");
  const room=roomBytes.toString(),roomTree=ast(room),roomEntry=exported(roomTree,"a");
  const roomFn=one(roomTree.body.filter(node=>node.type==="FunctionDeclaration"&&node.id.name===roomEntry),"private room entry");
  const [roomApp]=roomFn.params.map(maybeName),changes=[];
  const screen=one(nodesOf(roomFn,"CallExpression",node=>literal(node.arguments[1])==="vs-scr vs3d vsr-scr"),"private room native action root");
  changes.push({...screen.arguments[1],text:'"vs-scr vs3d vsr-scr offline-lan-room offline-versus-room"'});
  const friends=one(nodesOf(roomFn,"ExpressionStatement",node=>nodesOf(node,"CallExpression",call=>maybeName(call.callee.property)==="friends").length&&
    nodesOf(node,"CallExpression",call=>maybeName(call.callee.property)==="clanMates").length),"private room account friends loader");
  changes.push({...friends,text:"void 0;"});
  const friendsView=one(nodesOf(roomFn,"VariableDeclarator",node=>node.init?.type==="ArrowFunctionExpression"&&
    has(node.init,"Tu amigo ya está en la sala.")),"private-room invitation help");
  const friendsRoot=one(nodesOf(roomFn,"VariableDeclarator",node=>node.init?.type==="CallExpression"&&cls(node.init,"vsr-friends")),
    "private-room local invitation container").id.name;
  changes.push({...friendsView.init,text:`()=>globalThis.PokeBonkOfflineUI.versusRoomTools(${friendsRoot})`});
  const codeCopy=one(nodesOf(roomFn,"VariableDeclarator",node=>node.init?.type==="CallExpression"&&
    nodesOf(node.init,"CallExpression",call=>maybeName(call.callee.property)==="writeText").length&&
    !nodesOf(node.init,"CallExpression",call=>call.arguments[0]?.type==="CallExpression").length),"native Versus copy-code control");
  changes.push({...codeCopy.init,text:'globalThis.PokeBonkOfflineUI.versusCopyCode()'});
  const codeValue=one(nodesOf(codeCopy,"CallExpression",node=>maybeName(node.callee.property)==="writeText"),
    "private-room shared code value").arguments[0];
  const codeFormat=one(nodesOf(roomFn,"AssignmentExpression",node=>maybeName(node.left.property)==="textContent"&&
    nodesOf(node.right,"CallExpression",call=>maybeName(call.callee.property)==="slice"&&literal(call.arguments[1])===3).length===1),
    "native Versus code grouping");
  changes.push({...codeFormat.right,text:`globalThis.PokeBonkOfflineUI.formatVersusCode(${room.slice(codeValue.start,codeValue.end)})`});
  const linkCopy=nodesOf(roomFn,"VariableDeclarator",node=>node.init?.type==="CallExpression"&&node.init!==codeCopy.init&&
    nodesOf(node.init,"CallExpression",call=>maybeName(call.callee.property)==="writeText").length);
  for(const node of linkCopy)changes.push({...node.init,text:"null"});
  const share=one(nodesOf(roomFn,"VariableDeclarator",node=>node.init?.type==="ConditionalExpression"&&
    nodesOf(node.init,"CallExpression",call=>maybeName(call.callee.property)==="share").length),"private-room website sharing");
  changes.push({...share.init,text:"null"});
  const kickHidden=one(nodesOf(roomFn,"AssignmentExpression",node=>maybeName(node.left.property)==="hidden"&&
    has(node.right,"host")),"private-room account kick");
  changes.push({...kickHidden.right,text:"true"});
  // Cosmetic changes must repaint even when neither trainer toggles Ready.
  const repaintKey=one(nodesOf(roomFn,"CallExpression",node=>maybeName(node.callee.property)==="join"&&literal(node.arguments[0])==="|"),
    "Versus room identity repaint key").callee.object;
  if(repaintKey.type!=="ArrayExpression")throw Error("Unsupported Versus identity repaint catalog.");
  const identities=maybeName(repaintKey.elements[1]?.object);
  let rivalRead=repaintKey.elements[2];
  while(["ChainExpression","LogicalExpression"].includes(rivalRead?.type))rivalRead=rivalRead.expression??rivalRead.left;
  const rival=maybeName(rivalRead?.object);
  if(!identities||!rival)throw Error("Unsupported Versus trainer identity bindings.");
  changes.push({start:repaintKey.end-1,end:repaintKey.end-1,
    text:`,${identities}.avatar,${identities}.frame,${identities}.title,${rival}?.avatar,${rival}?.frame,${rival}?.title,${maybeName(repaintKey.elements[0].object)}.discoverable,${maybeName(repaintKey.elements[0].object)}.transport`});
  const accountHints=new Map([
    ["Invita a un amigo","Invite your opponent"],
    ["Tu amigo escribe el código en «Jugar con un amigo» del Versus, abre el enlace o acepta tu invitación.",
      "Share the room code. Use the same app build and connection mode on both devices. LAN works without Internet."],
  ]);
  for(const node of [...nodesOf(roomFn,"Literal"),...nodesOf(roomFn,"TemplateLiteral")])
    if(accountHints.has(literal(node)))changes.push({...node,text:JSON.stringify(accountHints.get(literal(node)))});
  const leave=one(nodesOf(roomFn,"VariableDeclarator",node=>node.init?.type==="ArrowFunctionExpression"&&node.init.async&&
    has(node.init,"/versus/room/leave")),"private-room leave action");
  changes.push({start:leave.init.body.start+1,end:leave.init.body.start+1,
    text:`if(!globalThis.PokeBonkVersusLeaving){globalThis.PokeBonkOfflineUI.versusConfirmLeave(${roomApp},()=>{globalThis.PokeBonkVersusLeaving=true;void ${leave.id.name}().finally(()=>{globalThis.PokeBonkVersusLeaving=false})});return;}`});
  files.set(roomName,Buffer.from(edits(room,changes)+`\nglobalThis.PokeBonkOpenVersusRoom=async app=>{
    const {room}=await app.backend.versus(app.meta.account,"/versus/room");
    if(room)return ${roomEntry}(app,room);
    return globalThis.PokeBonkOpenVersusHome(app);
  };\n`));

  const [flowName,flowBytes]=source(files,(code,name)=>/^assets\/versusmatch-/.test(name)&&code.includes("vs-draft"),"Versus original draft");
  const flow=flowBytes.toString(),flowTree=ast(flow),matchEntry=exported(flowTree,"r");
  files.set(flowName,Buffer.from(flow+`\nglobalThis.PokeBonkOpenNativeVersusMatch=${matchEntry};\n`));

  const [mainName,mainBytes]=source(files,code=>code.includes("async signedIn(")&&code.includes("versusGo("),"Versus live engine");
  const main=mainBytes.toString(),mainTree=ast(main),engine=one(nodesOf(mainTree,"ClassExpression",node=>
    ["resultField","onFoeEvent","onInvasion","sync"].every(key=>node.body.body.some(method=>maybeName(method.key)===key))),"live Versus engine");
  const connect=one(engine.body.body.filter(method=>maybeName(method.key)==="connect"),"Versus native mesh replacement");
  const mainChanges=[{...connect,text:`connect(){
    const match=globalThis.PokeBonkOfflineVersus.current();
    if(!match||match.id!==this.id){this.link="failed";return;}
    this.members=[{id:this.me.id,slot:0},{id:this.foe.id,slot:1}];
    this.mesh=match.attachEngine(this);
  }`}];
  const launch=one(nodesOf(mainTree,"MethodDefinition",node=>maybeName(node.key)==="launch"&&
    nodesOf(node,"AssignmentExpression",item=>maybeName(item.left.property)==="onVersus").length),"native Versus application launch");
  const arg=maybeName(launch.value.params[0]);
  const leaveOldRoom=one(nodesOf(launch,"LogicalExpression",node=>
    maybeName(node.right.property)==="coopRoom"),"Versus keeps its native room");
  mainChanges.push({...leaveOldRoom,text:`${arg}.mode!=="versus"&&(${main.slice(leaveOldRoom.start,leaveOldRoom.end)})`});
  const returnHook=one(nodesOf(launch,"AssignmentExpression",node=>maybeName(node.left.property)==="onVersus"),"friendly results return action");
  mainChanges.push({...returnHook.right,text:'()=>{this.toMenu();void globalThis.PokeBonkOpenVersusRoom(this)}'});
  files.set(mainName,Buffer.from(edits(main,mainChanges)));

  // Forward the exact original rules/tactics/roster used by this client.
  const [cosmeticName,cosmeticBytes]=source(files,(_code,name)=>/^assets\/cosmetics-/.test(name),"Versus data catalogs");
  const cosTree=ast(cosmeticBytes.toString()),vars=cosTree.body.flatMap(node=>node.type==="VariableDeclaration"?node.declarations:[]);
  const rules=one(vars.filter(node=>node.init?.type==="ObjectExpression"&&
    ["acceptS","banS","pickS","hardCap","lives","bans"].every(key=>prop(node.init,key))),"original Versus rule constants");
  const tactics=one(vars.filter(node=>node.init?.type==="ArrayExpression"&&
    ["main","minor","frag"].every(kind=>node.init.elements.some(row=>literal(prop(row,"kind"))===kind))),"original tactics catalog");
  const maps=one(vars.filter(node=>node.init?.type==="ArrowFunctionExpression"&&node.init.params.length===0&&
    maybeName(node.init.body?.callee?.property)==="filter"&&
    nodesOf(node.init,"CallExpression",call=>maybeName(call.callee.property)==="flatMap"&&
      call.arguments[0]?.type==="ArrowFunctionExpression"&&
      maybeName(call.arguments[0].body?.property)==="maps").length===1),
  "original Versus destination catalog");
  const mapsExport=one(nodesOf(cosTree,"ExportSpecifier",node=>maybeName(node.local)===maybeName(maps.id)),
    "Versus destination export");
  const rosterFilter=one(nodesOf(flowTree,"CallExpression",node=>maybeName(node.callee.property)==="filter"&&
    node.arguments[0]?.body?.type==="CallExpression"&&maybeName(node.arguments[0].body.callee.property)==="has"),"draft playable roster");
  const rosterLocal=maybeName(rosterFilter.arguments[0].body.callee.object);
  const rosterImport=one(nodesOf(flowTree,"ImportDeclaration").flatMap(node=>node.specifiers
    .filter(specifier=>maybeName(specifier.local)===rosterLocal).map(specifier=>({node,specifier}))),"draft roster import");
  const publicExport=local=>maybeName(one(nodesOf(cosTree,"ExportSpecifier",node=>maybeName(node.local)===local),local+" original data export").exported);
  files.set("offline/upstream-versus.js",Buffer.from(
    `export {${publicExport(maybeName(rules.id))} as rules,${publicExport(maybeName(tactics.id))} as tactics,${maybeName(mapsExport.exported)} as maps} from "../${cosmeticName}";\n`+
    `export {${maybeName(rosterImport.specifier.imported)} as roster} from "../assets/${literal(rosterImport.node.source).slice(2)}";\n`));
  const copyText=new Map([
    ["Rendirte es una derrota; abandonar, también, y además te castiga.","Surrendering ends the friendly match. No ranking or matchmaking penalty applies."],
    ["Si se te cierra el juego, puedes **volver al combate**: te cuesta una vida, como una caída. Con la última vida no hay vuelta.",
      "Keep both apps open. A friendly match cannot be restored after the app process closes; your saved progression stays safe."],
    ["Al acabar, **honra a tu rival**: Deportividad, Gran rival o Estratega. Los honores suben tu **nivel de Honor**, que todos ven en tu perfil.",
      "Emotes are available during play. Private friendlies do not award public honor, rank or prizes."],
    ["No aceptar a tiempo te deja unos minutos sin poder buscar.","Accept before the timer ends. Declining cancels this friendly without a penalty."],
    ["Hasta dentro de un rato no podrás volver a buscar.","The draft was cancelled. Return to the same room for another friendly."],
    ["El servidor confirma quién ha ganado","Confirming the friendly result with both devices"],
    ["¡Tiempo!","Time!"],
    ["Los dos seguís en pie: decide el servidor (vidas y bajas)","The peer host resolves the friendly: lives first, then KOs."],
    ["Conexión con {name} inestable: seguimos por el servidor","Connection to {name} interrupted. Keep both apps open while the native peer transport reconnects."],
  ]);
  for(const file of [hubName,flowName,mainName]){
    const code=files.get(file).toString(),tree=ast(code),translations=[];
    for(const node of [...nodesOf(tree,"Literal"),...nodesOf(tree,"TemplateLiteral")])
      if(copyText.has(literal(node)))translations.push({...node,text:JSON.stringify(copyText.get(literal(node)))});
    files.set(file,Buffer.from(edits(code,translations)));
  }
}
