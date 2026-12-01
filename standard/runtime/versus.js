// Friendly Versus coordinator for the ORIGINAL 0.10.50 draft and game engine.
// All messages use the existing native room's authenticated reliable channel.
// No official account API, renderer socket, ICE credentials or ranked service.
import {coopAppearance,versusRoster} from "../common/coop-appearance.mjs";
import {COOP_MAPS} from "../common/coop-rules.mjs";

const copy=value=>JSON.parse(JSON.stringify(value));
let current;
export const nativeVersusSession=()=>current;
const native=()=>globalThis.PokeBonkLocalCoop;
const fault=message=>Object.assign(Error(message),{status:409});
const identity=member=>({id:member.id,name:member.name,...coopAppearance(member.appearance),
  tag:"OFF",species:member.species,league:versusRoster(member.roster),wins:0,ready:member.ready===true});
const now=()=>performance.now();

export class NativeVersusMatch {
  constructor(session,room,backend,{clock=Date.now,tick=true}={}) {
    if(session.match?.mode!=="versus"||session.members.length!==2||!backend.versusRules?.rules)
      throw fault("This build cannot start that Versus match.");
    this.session=session;this.room=room;this.backend=backend;this.clock=clock;
    this.rules=backend.versusRules.rules;this.id=session.match.party;this.seed=session.match.seed;
    this.me=session.me;this.host=session.members[0].id;this.isHost=this.me===this.host;
    this.foe=session.members.find(member=>member.id!==this.me).id;
    this.players=session.members.map(member=>{
      const player=identity(member);
      player.league=player.league.filter(id=>backend.versusRules.roster.has(id));
      if(!player.league.length)throw fault("Both trainers need an available Pokémon.");
      return {...player,accepted:false,banned:false,picked:false,bans:[],pick:null,tac:this.tactics()};
    });
    this.pending=new Map();this.responses=new Map();this.serial=0;this.revision=0;this.seenRevision=-1;
    this.syncStates=new Map();this.events=new Map();this.eventSeen=new Map();this.loaded=new Set();
    this.phase="accept";this.until=clock()+this.rules.acceptS*1000;
    this.room.ev={ctl:(peer,data)=>this.receive(peer,data),closed:()=>this.disconnected()};
    if(this.isHost)this.publish();
    else this.send(this.host,{kind:"hello"});
    if(tick){this.timer=setInterval(()=>this.tick(),250);this.timer.unref?.();}
  }
  tactics(value={}) {
    const catalog=this.backend?.versusRules?.tactics??[];
    const main=catalog.filter(row=>row.kind==="main"),minor=catalog.filter(row=>row.kind==="minor"),frag=catalog.filter(row=>row.kind==="frag");
    const p=main.find(row=>row.id===value.p)??main[0],f=frag.find(row=>row.id===value.f)??frag[0];
    const selected=Array.isArray(value.m)?value.m.filter(id=>typeof id==="string").slice(0,2):[];
    const rows=[];
    for(const id of [...selected,...minor.map(row=>row.id)]){
      const row=minor.find(row=>row.id===id);
      if(row&&!rows.some(item=>item.row===row.row)&&rows.length<2)rows.push(row);
    }
    if(!p||!f||rows.length!==2)throw fault("The bundled Versus tactics need review.");
    return {p:p.id,m:rows.map(row=>row.id),f:f.id};
  }
  player(id){return this.players.find(player=>player.id===id);}
  peer(id){return this.players.find(player=>player.id!==id);}
  send(peer,data) {
    if(this.disposed||!this.room.open)return false;
    return this.room.mesh.sendCtl(peer,{t:"offline-versus",id:this.id,...data});
  }
  view(id=this.me) {
    if(!this.isHost){
      if(!this.remote)throw fault("Waiting for the host's Versus clock.");
      return {...copy(this.remote),now:this.remote.now+Math.max(0,now()-this.receivedAt)};
    }
    const mine=copy(this.player(id)),foe=copy(this.peer(id));
    if(["accept","ban","pick"].includes(this.phase)){foe.pick=null;delete foe.skin;delete foe.tac;}
    return {id:this.id,seed:this.seed,queue:"friendly",phase:this.phase,now:this.clock(),until:this.until,
      startAt:this.startAt??null,biome:this.biome??null,me:mine,foe,signals:[],
      sync:{state:this.syncStates.get(foe.id)??null,events:(this.events.get(foe.id)??[]).slice(-60)},
      ...(this.result?{result:{winner:this.result.winner===id?"me":this.result.winner?"foe":null,
        reason:this.result.reason,time:this.result.time??0,queue:"friendly",note:"friendly",delta:0,
        me:this.syncStates.get(id)??null,foe:this.syncStates.get(foe.id)??null}}:{})};
  }
  publish() {
    if(!this.isHost||this.disposed)return;
    this.revision++;
    this.send(this.foe,{kind:"view",revision:this.revision,view:this.view(this.foe)});
    this.engine?.onView(this.view());
  }
  receive(peer,message) {
    if(peer!==this.foe||message?.t!=="offline-versus"||message.id!==this.id||
        JSON.stringify(message).length>30000||this.disposed)return;
    if(message.kind==="engine"){
      if(!this.enginePayload(message.payload))return;
      this.engine?.onCtl(message.payload);
      if(this.isHost)this.engineMessage(peer,message.payload);
      return;
    }
    if(message.kind==="hello"&&this.isHost){this.publish();return;}
    if(message.kind==="view"&&!this.isHost&&peer===this.host){
      const value=message.view;
      if(!Number.isSafeInteger(message.revision)||message.revision<this.seenRevision||
        value?.id!==this.id||value.seed!==this.seed||value.me?.id!==this.me||value.foe?.id!==this.foe||
        !["accept","ban","pick","reveal","load","play","done","cancelled","void"].includes(value.phase)||
        !Number.isFinite(value.now)||!Number.isFinite(value.until))return;
      this.seenRevision=message.revision;this.remote=copy(value);this.receivedAt=now();
      this.engine?.onView(this.view());
      return;
    }
    if(message.kind==="request"&&this.isHost){
      if(typeof message.request!=="string"||!/^\d{1,9}$/.test(message.request)||typeof message.action!=="string")return;
      const cached=this.responses.get(message.request);
      if(cached){this.send(peer,cached);return;}
      let response;
      try{this.action(peer,message.action,message.data??{});response={kind:"response",request:message.request,view:this.view(peer)};}
      catch(error){response={kind:"response",request:message.request,error:String(error.message).slice(0,180)};}
      this.responses.set(message.request,response);
      for(const key of [...this.responses.keys()].slice(0,-96))this.responses.delete(key);
      this.send(peer,response);
      return;
    }
    if(message.kind==="response"&&!this.isHost){
      const wait=this.pending.get(message.request);if(!wait)return;
      this.pending.delete(message.request);clearTimeout(wait.timer);
      if(message.error)wait.reject(fault(String(message.error).slice(0,180)));
      else if(message.view?.id===this.id&&message.view.me?.id===this.me){
        this.remote=copy(message.view);this.receivedAt=now();wait.resolve(this.view());
      }else wait.reject(fault("Invalid friendly-match response."));
    }
  }
  async request(action,data={}) {
    if(JSON.stringify(data).length>20000)throw fault("That match update is too large.");
    if(this.isHost){this.action(this.me,action,data);return this.view();}
    if(this.disposed||!this.room.open)throw fault("The Versus room is closed.");
    const request=String(++this.serial);
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{this.pending.delete(request);reject(fault("The peer connection was interrupted. Keep both apps open and reconnect."));},10000);
      this.pending.set(request,{resolve,reject,timer});
      if(!this.send(this.host,{kind:"request",request,action,data})){
        this.pending.delete(request);clearTimeout(timer);reject(fault("Reconnecting to your opponent…"));
      }
    });
  }
  action(id,action,data) {
    this.advance();
    const player=this.player(id);if(!player)throw fault("Unknown Versus trainer.");
    if(action==="view")return;
    if(["done","void","cancelled"].includes(this.phase)){
      if(["sync","ko","forfeit","honor"].includes(action))return;
      throw fault("This friendly match has finished.");
    }
    if(action==="accept"){
      if(this.phase!=="accept"||typeof data.yes!=="boolean")throw fault("That acceptance is not current.");
      if(!data.yes){this.cancel();return;}
      player.accepted=true;
      if(this.players.every(p=>p.accepted))this.phaseTo("ban",this.rules.banS);
    }else if(action==="ban"){
      if(this.phase!=="ban"||player.banned||!Array.isArray(data.species)||
        data.species.length>this.rules.bans||new Set(data.species).size!==data.species.length||
        data.species.some(species=>!this.peer(id).league.includes(species)))throw fault("Choose up to two of your opponent's Pokémon to ban.");
      const banned=new Set([...data.species,...this.peer(id).bans]);
      if(this.players.some(p=>!p.league.some(species=>!banned.has(species))))
        throw fault("Leave at least one available Pokémon for each trainer.");
      player.bans=[...data.species];player.banned=true;
      if(this.players.every(p=>p.banned))this.phaseTo("pick",this.rules.pickS);
    }else if(action==="pick"){
      const banned=this.players.flatMap(p=>p.bans);
      if(this.phase!=="pick"||!player.league.includes(data.species)||banned.includes(data.species))
        throw fault("Choose an available Pokémon that was not banned.");
      player.pick=data.species;player.picked=true;player.tac=this.tactics(data.tac??player.tac);
      if(data.skin!==undefined)this.selectSkin(player,data.skin);
      if(this.players.every(p=>p.picked)){
        const maps=this.backend.versusRules.maps().filter(map=>COOP_MAPS.includes(map));
        if(!maps.length)throw fault("No supported Versus maps are bundled.");
        this.biome=maps[this.seed%maps.length];this.phaseTo("reveal",this.rules.revealS);
      }
    }else if(action==="skin"){
      if(!["pick","reveal"].includes(this.phase))throw fault("The match appearance is locked.");
      this.selectSkin(player,data.skin);
    }else if(action==="tactics"){
      if(this.phase!=="pick")throw fault("Tactics are locked after the reveal.");
      player.tac=this.tactics(data.tac);
    }else if(action==="loaded"){
      if(!["load","play"].includes(this.phase))throw fault("The draft is not ready.");
      this.loaded.add(id);
      if(this.loaded.size===2&&this.phase==="load"){
        this.startAt=this.clock()+1800;this.phase="play";this.until=this.startAt+this.rules.hardCap*1000;
      }
    }else if(action==="sync"){
      this.acceptState(id,data.state);
      if(!Array.isArray(data.events)||data.events.length>60)throw fault("Invalid Versus events.");
      for(const event of data.events)this.acceptEvent(id,event);
    }else if(action==="ko"){
      this.acceptEvent(id,{k:"ko",n:0,t:data.t});
    }else if(action==="forfeit"){
      this.finish(this.peer(id).id,"forfeit");
    }else if(action==="honor"){
      return; // Original friendly rules award no honor, rank, pass XP or prizes.
    }else throw fault("That action is not available in friendly Versus.");
    this.publish();
  }
  selectSkin(player,value) {
    if(value!==null&&value!==undefined&&(typeof value!=="string"||
      !["shiny","spectral","classic","m1","m2","t1","t2","l1","l2","l3","st","vg","my"].includes(value)))
      throw fault("Invalid Pokémon appearance.");
    player.skin=value??null;
  }
  phaseTo(phase,seconds){this.phase=phase;this.until=this.clock()+seconds*1000;}
  advance() {
    if(!this.isHost||this.result||this.clock()<this.until)return;
    if(this.phase==="accept"){this.cancel();return;}
    if(this.phase==="ban"){
      for(const player of this.players)player.banned=true;
      this.phaseTo("pick",this.rules.pickS);
    }else if(this.phase==="pick"){
      const banned=this.players.flatMap(player=>player.bans);
      for(const player of this.players)if(!player.picked){
        player.pick=player.league.find(id=>!banned.includes(id));player.picked=true;
      }
      const maps=this.backend.versusRules.maps().filter(map=>COOP_MAPS.includes(map));
      this.biome=maps[this.seed%maps.length];this.phaseTo("reveal",this.rules.revealS);
    }else if(this.phase==="reveal")this.phaseTo("load",this.rules.loadS);
    else if(this.phase==="load")this.finish(null,"load-timeout");
    else if(this.phase==="play"){
      const scored=this.players.map(player=>({id:player.id,...this.syncStates.get(player.id)}));
      const [a,b]=scored,al=a.lives??this.rules.lives,bl=b.lives??this.rules.lives;
      const winner=al!==bl?(al>bl?a.id:b.id):(a.kills??0)!==(b.kills??0)?((a.kills??0)>(b.kills??0)?a.id:b.id):null;
      this.finish(winner,"time");
    }
    this.publish();
  }
  tick() {
    if(this.disposed)return;
    if(!this.room.open){this.disconnected();return;}
    const phase=this.isHost?this.phase:this.remote?.phase;
    if(["cancelled","done","void"].includes(phase)&&!this.draftSettled&&!this.backend.state.activeRun?.ticket?.lan?.launched){
      this.draftSettled=true;
      void this.backend.cancelVersusDraft(this.id).catch(()=>{this.draftSettled=false;});
    }
    if(this.isHost){this.advance();if(now()-(this.publishedAt??0)>1000){this.publishedAt=now();this.publish();}}
    else if(!this.remote&&now()-(this.helloAt??0)>1200){this.helloAt=now();this.send(this.host,{kind:"hello"});}
  }
  acceptState(id,state) {
    if(!state||typeof state!=="object"||!Number.isFinite(state.t)||state.t<0||
      !Number.isFinite(state.lives)||state.lives<0||state.lives>this.rules.lives||
      !Number.isFinite(state.kills)||state.kills<0||JSON.stringify(state).length>8000)
      throw fault("Invalid opponent state.");
    this.syncStates.set(id,copy(state));
    if(this.phase==="play"&&this.startAt&&this.clock()-this.startAt>this.rules.behind.heardS*1000&&
      (this.clock()-this.startAt)/1000-state.t>this.rules.behind.s)this.finish(this.peer(id).id,"behind");
  }
  acceptEvent(id,event) {
    if(!this.eventValid(event))throw fault("Invalid Versus event.");
    const seen=this.eventSeen.get(id)??new Set();
    if(seen.has(event.n)&&event.n!==0)return;
    seen.add(event.n);this.eventSeen.set(id,seen);
    for(const n of [...seen].slice(0,-512))seen.delete(n);
    const events=this.events.get(id)??[];events.push(copy(event));this.events.set(id,events.slice(-60));
    if(event.k==="gg")this.finish(this.peer(id).id,"forfeit");
    if(event.k==="ko"){
      this.knockouts??=new Map();this.knockouts.set(id,Number.isFinite(event.t)?event.t:Infinity);
      if(!this.koTimer)this.koTimer=setTimeout(()=>{
        this.koTimer=null;if(this.result)return;
        const [a,b]=this.players,at=this.knockouts.get(a.id),bt=this.knockouts.get(b.id);
        const winner=at!==undefined&&bt!==undefined?(Math.abs(at-bt)<.05?null:at<bt?b.id:a.id):at!==undefined?b.id:a.id;
        this.finish(winner,"ko");this.publish();
      },150);
    }
  }
  engineMessage(id,payload) {
    try{
      if(payload?.k==="st")this.acceptState(id,payload.s);
      if(payload?.k==="ev")this.acceptEvent(id,payload.e);
    }catch{/* Malformed peer display state cannot write progress or crash play. */}
  }
  eventValid(event) {
    if(!event||typeof event!=="object"||!["inv","claim","claimed","life","ko","gg","evo","emo","def"].includes(event.k)||
      !Number.isSafeInteger(event.n)||event.n<0||event.n>1000000000||JSON.stringify(event).length>1500)return false;
    if(["claim","claimed"].includes(event.k)&&!["dom","boss"].includes(event.o))return false;
    if(event.k==="claimed"&&typeof event.mine!=="boolean")return false;
    if(event.k==="claim"&&(!Number.isFinite(event.t)||event.t<0))return false;
    if(event.k==="inv"&&(!Number.isInteger(event.c)||event.c<1||event.c>3))return false;
    if(event.k==="life"&&(!Number.isInteger(event.left)||event.left<0||event.left>this.rules.lives))return false;
    if(event.k==="ko"&&(!Number.isFinite(event.t)||event.t<0))return false;
    if(event.k==="evo"&&(!Number.isInteger(event.species)||event.species<1||event.species>10000))return false;
    if(event.k==="emo"&&(typeof event.e!=="string"||!/^[a-z0-9-]{1,40}$/.test(event.e)))return false;
    if(event.k==="def"&&!["counter","brake"].includes(event.how))return false;
    return true;
  }
  enginePayload(payload) {
    if(payload?.k==="hi")return true;
    if(payload?.k==="ev")return this.eventValid(payload.e);
    const state=payload?.s;
    return payload?.k==="st"&&state&&typeof state==="object"&&JSON.stringify(state).length<=8000&&
      ["t","lives","kills","hp","level","species"].every(key=>Number.isFinite(state[key])&&state[key]>=0)&&
      state.lives<=this.rules.lives&&state.species<=10000;
  }
  attachEngine(engine) {
    this.engine=engine;
    const controller=this;
    queueMicrotask(()=>engine.onLink(controller.room.linkState(controller.foe)));
    return {
      sync(){},onSignal(){},autoRetry:0,
      state:()=>controller.room.linkState(controller.foe),
      unstable:()=>!controller.room.open||controller.room.linkState(controller.foe)!=="open",
      sendCtl(peer,payload){
        if(peer!==controller.foe)return false;
        if(controller.isHost)controller.engineMessage(controller.me,payload);
        return controller.send(peer,{kind:"engine",payload});
      },
      close(){if(controller.engine===engine)controller.engine=null;},
    };
  }
  finish(winner,reason) {
    if(this.result)return;
    this.result={winner,reason,time:this.startAt?Math.max(0,(this.clock()-this.startAt)/1000):0};
    this.phase=reason==="disconnect"?"void":"done";this.until=this.clock();
  }
  cancel(){this.phase="cancelled";this.result={winner:null,reason:"declined",time:0};this.until=this.clock();this.publish();}
  disconnected() {
    if(this.disposed)return;
    if(this.isHost){this.finish(null,"disconnect");this.publish();}
    else if(this.remote){this.remote={...this.view(),phase:"void",result:{winner:null,reason:"disconnect",time:0}};this.receivedAt=now();}
    this.engine?.onView(this.view());
    this.dispose();
  }
  dispose() {
    this.disposed=true;clearInterval(this.timer);clearTimeout(this.koTimer);
    for(const wait of this.pending.values()){clearTimeout(wait.timer);wait.reject(fault("The match has closed."));}
    this.pending.clear();
  }
}

export async function startNativeVersus(session,room,backend) {
  current?.dispose();current=new NativeVersusMatch(session,room,backend);
  const match=current;
  // The original room polling opens the original draft once its native
  // prepared barrier is complete. This also covers a backgrounded room view.
  await globalThis.PokeBonkOpenNativeVersusMatch?.(globalThis.PokeBonkNativeApp,match.id);
  return match;
}

export function nativeVersusRoom(backend) {
  const state=native()?.state();
  if(state?.settings?.tier!==8||!["hosting","lobby","preparing","playing"].includes(state.phase))return null;
  const players=state.members.map(identity),host=players[0],guest=players[1]??null;
  const group=[...players.map(player=>player.id)].sort().join("|");
  const runs=(backend.state?.versusHistory??[]).filter(row=>row.room===group);
  for(const player of players)player.wins=runs.filter(row=>row.winner===player.id).length;
  return {code:state.code,me:state.role==="host"?"host":"guest",host,guest,played:runs.length,
    discoverable:state.seats?.discoverable===true,connectionMode:state.connectionMode??"lan",transport:state.transport??"lan",
    blocked:state.linked||players.length<2?null:"Connecting peer links…",
    ...(state.phase==="playing"&&state.match?{match:{id:state.match.party,live:!runs.some(row=>row.id===state.match.party)}}:{})};
}

export async function versusRequest(backend,_account,route,verb="GET",data={}) {
  if(typeof route!=="string"||route.length>240||!["GET","POST"].includes(verb))throw fault("Unsupported local Versus operation.");
  if(route==="/versus/room"&&verb==="GET")return {room:nativeVersusRoom(backend)};
  if(route==="/versus/room/leave"&&verb==="POST"){
    const state=native()?.state();
    if(state?.settings?.tier===8)native().send("leave");
    return {left:true};
  }
  if(route==="/versus/room/ready"&&verb==="POST"){
    const state=native()?.state(),mine=state?.members.find(member=>member.id===state.me);
    if(state?.settings?.tier!==8||!["hosting","lobby"].includes(state.phase)||typeof data.yes!=="boolean")
      throw fault("Return to the friendly room before readying up.");
    if(mine.ready!==data.yes)native().send("room-ready");
    return nativeVersusRoom(backend);
  }
  if(route==="/versus/ice")return {servers:[]}; // Native transport already owns ICE.
  const parsed=/^\/versus\/match\/(lan-[\w-]{1,80})(?:\/([a-z]+))?(?:\?after=\d+)?$/.exec(route);
  if(parsed){
    const match=current;
    if(!match||match.id!==parsed[1])throw fault("That friendly match is not active on this device.");
    return match.request(parsed[2]??"view",data);
  }
  throw fault("This offline edition supports friendly Versus rooms, without public rankings, prizes or account services.");
}

Object.defineProperty(globalThis,"PokeBonkOfflineVersus",{configurable:true,value:Object.freeze({current:()=>current})});
