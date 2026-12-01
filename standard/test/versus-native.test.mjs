// Authored for the single verification pass after screenshot approval.
import test from "node:test";
import assert from "node:assert/strict";
import {NativeVersusMatch} from "../runtime/versus.js";
import {coopDestination,coopConfig,coopRoomMatches} from "../common/coop-rules.mjs";

function fixture(){
  let at=1000000;
  const packets=[],rooms={},matches={},ids=["lan-host","lan-friend"];
  const players=ids.map((id,slot)=>({id,slot,name:slot?"Friend":"Host",species:slot?7:4,ready:true,
    appearance:{avatar:"",frame:"s2",title:"s2",skins:[]},roster:[1,4,7,25,155,158]}));
  const rules={acceptS:12,banS:20,pickS:25,revealS:9,loadS:45,hardCap:1080,lives:2,bans:2,behind:{s:45,heardS:20}};
  const tactics=[{id:"asedio",kind:"main"},{id:"reflejos",kind:"minor",row:0},
    {id:"coraza",kind:"minor",row:1},{id:"hp",kind:"frag"}];
  const backend={versusRules:{rules,tactics,maps:()=>["forest","desert"],roster:new Map(players[0].roster.map(id=>[id,{}]))},
    state:{activeRun:{ticket:{lan:{launched:false}}}}};
  for(const me of ids)rooms[me]={open:true,room:{host:ids[0]},linkState:()=>"open",mesh:{
    sendCtl(peer,payload){packets.push({from:me,to:peer,payload});queueMicrotask(()=>rooms[peer].ev?.ctl(me,structuredClone(payload)));return true;},
  }};
  for(const me of ids)matches[me]=new NativeVersusMatch({me,members:structuredClone(players),
    match:{mode:"versus",party:"lan-friendly-fixture",seed:42}},rooms[me],backend,{clock:()=>at,tick:false});
  return {host:matches[ids[0]],friend:matches[ids[1]],packets,advance:ms=>{at+=ms;},
    close(){for(const match of Object.values(matches))match.dispose();}};
}
test("friendly discovery is separate from co-op and resolves the reserved native mode",()=>{
  assert.deepEqual(coopDestination("versus"),{biome:"forest",tier:8});
  assert.deepEqual(coopConfig(coopDestination("versus")),{biome:"forest",tier:0,mode:"versus"});
  assert.equal(coopRoomMatches({biome:"forest",tier:8},""),false);
  assert.equal(coopRoomMatches({biome:"forest",tier:0},"versus"),false);
  assert.equal(coopRoomMatches({biome:"forest",tier:8},"versus"),true);
});
test("original friendly phases enforce bans, withhold blind picks, and wait for both loaded engines",async()=>{
  const f=fixture();
  try{
    await f.host.request("accept",{yes:true});await f.friend.request("accept",{yes:true});
    assert.equal(f.host.view().phase,"ban");
    await assert.rejects(f.host.request("ban",{species:[1,4,7]}),/two/);
    await f.host.request("ban",{species:[1,4]});await f.friend.request("ban",{species:[7,25]});
    await assert.rejects(f.host.request("pick",{species:1}),/available/);
    await f.host.request("pick",{species:155});
    assert.equal(f.friend.view().foe.pick,null);
    assert.equal(f.friend.view().foe.tac,undefined);
    await f.friend.request("pick",{species:158});
    assert.equal(f.friend.view().phase,"reveal");assert.equal(f.friend.view().foe.pick,155);
    f.advance(9001);await f.host.request("view");
    await f.host.request("loaded");assert.equal(f.host.view().startAt,null);
    await f.friend.request("loaded");
    assert.equal(f.host.view().phase,"play");
    assert.equal(f.host.view().startAt,f.friend.view().startAt);
    assert.equal(f.host.view().seed,f.friend.view().seed);
    assert.equal(f.host.view().biome,f.friend.view().biome);
  }finally{f.close();}
});
test("declining a friendly cancels it without ranking penalties or a fabricated winner",async()=>{
  const f=fixture();
  try{
    await f.friend.request("accept",{yes:false});
    const view=f.friend.view();
    assert.equal(view.phase,"cancelled");assert.equal(view.result.winner,null);
    assert.equal(view.result.note,"friendly");assert.equal(view.result.delta,0);
    assert.equal(view.penaltyUntil,undefined);
  }finally{f.close();}
});
test("peer control carries original game events without a renderer socket or service credentials",async()=>{
  const f=fixture(),received=[];
  try{
    const engine={onLink(){},onView(){},onCtl:payload=>received.push(payload)};
    f.friend.attachEngine(engine);
    const mesh=f.host.attachEngine({onLink(){},onView(){},onCtl(){}});
    const event={k:"ev",e:{k:"inv",n:1,c:2,act:0,nth:1}};
    mesh.sendCtl(f.friend.me,event);await new Promise(resolve=>setImmediate(resolve));
    assert.deepEqual(received,[event]);
    assert.equal(f.host.enginePayload({k:"ev",e:{k:"claim",n:2,o:"__proto__",t:0}}),false);
    const text=JSON.stringify(f.packets);
    for(const key of ["sessionToken","credential","turn:","stun:","https://api.pokebonk.com"])
      assert.equal(text.includes(key),false);
  }finally{f.close();}
});
