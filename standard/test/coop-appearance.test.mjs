// Authored for the next approved focused verification pass.
import test from "node:test";
import assert from "node:assert/strict";
import {coopAppearance} from "../common/coop-appearance.mjs";
import {lanState} from "../common/lan-policy.mjs";
import {internetState} from "../common/internet-coop.mjs";
import {NativeInternet} from "../desktop/coop.mjs";
import {NativeLan} from "../desktop/lan.mjs";
import {LanLobby} from "../runtime/lan-lobby.js";
import {OfflineBackend} from "../runtime/backend.js";
const selected={avatar:"tr:visionary",frame:"s3c-1",title:"idea",skins:[155]};
const member={id:"lan-friend",name:"Friend",slot:0,species:155,ready:true,appearance:selected};
const state={phase:"hosting",role:"host",me:member.id,linked:false,members:[member]};
test("only bounded selected cosmetics cross the co-op boundary, never profile balances or credentials",()=>{
  assert.deepEqual(coopAppearance({...selected,stardust:10000,cosmetics:["secret-inventory"],token:"secret"}),selected);
  assert.deepEqual(coopAppearance(),{avatar:"",frame:"",title:"",skins:[]});
  for(const value of [{...selected,avatar:"https://evil.invalid/a.png"},{...selected,frame:"../../file"},
    {...selected,title:"<img onerror=alert(1)>"},{...selected,title:"a".repeat(65)},
    {...selected,skins:[1.5]},{...selected,skins:[12000]},{...selected,skins:Array(513).fill(4)}])
    assert.throws(()=>coopAppearance(value));
});
test("LAN and both Internet projections preserve appearances without exposing nested private fields",()=>{
  const input={...state,members:[{...member,appearance:{...selected,credential:"never"}}]};
  for(const result of [lanState(input),...["stun-only","turn-fallback"].map(mode=>internetState(input,mode))]){
    assert.deepEqual(result.members[0].appearance,selected);
    assert.equal(JSON.stringify(result).includes("never"),false);
  }
  const lobby=new LanLobby(input,()=>{});
  assert.equal(lobby.mine.title,"idea");assert.equal(lobby.mine.frame,"s3c-1");
  assert.equal(lobby.mine.avatar,"tr:visionary");assert.equal(lobby.mine.tag,"[OFF]");
  assert.deepEqual(lobby.mine.skins,[155]);
});
test("native appearance refresh ignores renderer-supplied cosmetics and reads the saved selection",async()=>{
  for(const Type of [NativeLan,NativeInternet]){
    const sent=[];
    const native=new Type({identity:"test-identity",gateway:"https://test.example.workers.dev",profile:async()=>({appearance:selected}),
      emit(){},broker:value=>sent.push(value),interfaces:()=>[]});
    native.value=structuredClone(state);
    await native.fromGame("room-appearance",{frame:"spoof",token:"never"});
    assert.deepEqual(sent[0].data,selected);
    assert.equal(native.value.members[0].ready,true);
    sent.length=0;native.value.phase="playing";
    await native.fromGame("room-appearance");
    assert.deepEqual(sent,[]);
  }
});
test("appearance refresh follows a successful save, never a failed write or unrelated volume preference",async()=>{
  const previous=globalThis.PokeBonkLocalCoop,sent=[],saved={settings:{},...selected};
  const backend=Object.create(OfflineBackend.prototype);
  backend.rules={};
  backend.profile=()=>structuredClone(saved);
  let fail=false;
  backend.change=async work=>{
    const before=structuredClone(saved),result=work(saved);
    if(fail){Object.assign(saved,before);throw Error("interrupted write");}
    return result;
  };
  globalThis.PokeBonkLocalCoop={state:()=>({phase:"lobby"}),send:channel=>sent.push(channel)};
  try{
    await backend.savePrefs(null,{frame:"s2"});
    assert.deepEqual(sent,["room-appearance"]);assert.equal(saved.frame,"s2");
    await backend.savePrefs(null,{settings:{music:20}});
    assert.equal(sent.length,1);
    fail=true;
    await assert.rejects(backend.savePrefs(null,{frame:"s3c-2"}),/interrupted/);
    assert.equal(sent.length,1);assert.equal(saved.frame,"s2");
  }finally{globalThis.PokeBonkLocalCoop=previous;}
});
