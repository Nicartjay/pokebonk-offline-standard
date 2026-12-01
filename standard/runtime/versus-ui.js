import {nativeVersusRoom} from "./versus.js";
import {COOP_CONNECTION_MODES} from "../common/coop-mode.mjs";
export function installVersusUI(api,{el,button,icon}) {
  const state=()=>api.lan?.state()??{phase:"unavailable",members:[]};
  const action=(text,verb,className="vs-btn")=>{
    const link=el("a",text,className);link.href="/__native__/lan/"+verb;
    link.dataset.standardLanAction=verb;link.setAttribute("role","button");return link;
  };
  api.versusCopyCode=()=>action("Copy room code","copy");
  api.formatVersusCode=code=>code.length===6?code.slice(0,3)+" "+code.slice(3):code;
  api.versusRoomTools=container=>{
    const s=state(),wrap=el("div",null,"offline-versus-room-tools");
    const mode=COOP_CONNECTION_MODES.find(option=>option.value===(s.connectionMode??"lan"));
    wrap.append(el("b",mode?.title??"LAN"),el("p","Share the room code, or let opponents find this room.","vs-none"));
    const toggle=button(s.seats?.discoverable?"Find opponent: On":"Find opponent: Off",()=>{
      api.lan?.send("room-seats",{discoverable:!state().seats?.discoverable,capacity:2});
    },"vs-btn");
    toggle.disabled=s.role!=="host"||!["hosting","lobby"].includes(s.phase);
    toggle.setAttribute("aria-pressed",String(s.seats?.discoverable===true));
    wrap.append(toggle);container.replaceChildren(wrap);
  };
  api.versusConfirmLeave=(app,leave)=>{
    const s=state();
    if(s.settings?.tier===8&&["hosting","lobby","preparing","playing"].includes(s.phase))
      api.confirmLanLeave({open:true,isHost:s.role==="host"},leave);
    else leave();
  };
  api.versusHome=(app,original)=>{
    const header=el("header",null,"vs-top");
    header.append(button("Esc · Back",original.back,"vs-back"),original.logo(),el("div",null,"grow"),
      button("Tactics",original.tactics,"vs-how vs-tacbtn"),button("How to play",original.intro,"vs-how"));
    const stage=el("div",null,"vs-stage"),left=el("aside",null,"vs-rail me"),middle=el("div",null,"vs-mid"),right=el("aside",null,"vs-rail foe");
    const panel=(title,...children)=>{
      const section=el("section",null,"vs-panel");
      const heading=el("header",null,"vs-ph"),body=el("div",null,"offline-vs-panel-body");
      heading.append(el("b",title));body.append(...children);section.append(heading,body);return section;
    };
    const rule=(art,title,text)=>{
      const row=el("div",null,"vsr-rule"),image=icon(art,"uiicon"),body=el("div");
      image.width=24;image.height=24;
      body.append(el("b",title),el("p",text));row.append(image,body);return row;
    };
    const rulesPanel=(title,...rows)=>{
      const section=panel(title,...rows);
      section.classList.add("vsr-rules","offline-vs-details");return section;
    };
    left.append(rulesPanel("Friendly Versus",
      rule("map-boss","One opponent. Same seed.","Bans, blind picks, Tactics, invasions and two lives."),
      rule("check","Equal tournament Lab","Same Lab and match clock. No solo-progress advantage.")));
    const history=app.backend.state.versusHistory??[];
    const historyBody=el("div",null,"vs-hist-list");
    if(!history.length)historyBody.append(el("p","Finish a friendly match to set your first result.","vs-none"));
    for(const row of history.slice(0,6)){
      const entry=el("div",null,"vs-hrow");
      entry.append(el("b",row.foe),el("small",row.reason==="ko"?"Knockout":row.reason),el("small",row.biome));historyBody.append(entry);
    }
    left.append(panel("Your recent friendlies",historyBody));
    const plates=el("div",null,"vs-plates"),mine=el("div",null,"vs-plate me"),foe=el("div",null,"vs-plate foe");
    const profile=app.meta.profile;
    mine.append(el("small","You"),original.identity({name:profile.name,avatar:profile.avatar,frame:profile.frame,title:profile.title,tag:"OFF"},
      {side:"me",size:64,species:profile.lastSpecies}));
    foe.append(el("small","Opponent"),original.identity(null,{side:"foe",size:64}));
    plates.append(mine,foe);
    const entry=el("section",null,"vs-console vs-panel offline-lan-home offline-versus-entry");
    entry.append(el("h2","Play with a friend"),el("p","LAN without Internet, or STUN / TURN.","vs-none"),
      api.lanHomeTools(app,{destination:"versus"}));
    const create=action("Create private room","host","vs-btn ok vsr-make");
    const join=action("Join room","join","vs-btn");
    const find=action("Find a random opponent","find","vs-btn");
    const browse=api.lanPickRoomsButton();browse.className="vs-btn";
    const joinRow=el("div",null,"offline-versus-join");joinRow.append(join,browse);
    entry.append(create,api.lanJoinField(),joinRow,find,api.lanFindStatus(),api.lanCancelSearch());
    const note=el("p","Same app build · same connection mode","vs-none");note.dataset.lanStatus="true";
    entry.append(note);
    middle.append(plates,entry);
    right.append(rulesPanel("How a friendly works",
      rule("lock","No public ladder or prizes","No PL, rank, Battle Pass XP or honor. Results stay in your friendly history."),
      rule("crown","Rematch in the same room","Your room keeps the score. Return here for a rematch."),
      rule("globe","Native peer connection","LAN, STUN or TURN. No PokéBonk account needed.")));
    stage.append(left,middle,right);
    original.mount(el("i",null,"vs-shade"),header,stage);
    api.lan?.send("refresh");
    if(nativeVersusRoom(app.backend))void globalThis.PokeBonkOpenVersusRoom(app);
  };
  let starting;
  document.addEventListener("standard:lan-state",()=>{
    const s=state();
    if(s.settings?.tier!==8||!["hosting","lobby"].includes(s.phase))return;
    const ready=s.members.length===2&&s.linked&&s.members.every(member=>member.ready);
    if(!ready){starting=null;return;}
    if(s.role==="host"&&starting!==s.me){starting=s.me;api.lan.send("room-start");}
  });
}
