// Original animated-avatar composition from PokéBonk 0.10.35, kept local.
// This renderer accepts reviewed artwork IDs only. Ownership and selection
// still use the original cosmetic checks; rendering never grants a reward.
import {coopAppearance} from "../common/coop-appearance.mjs";
const ANIMATED_TRAINER_ASSETS = Object.freeze({
  visionary: "assets/ui/avatars/visionary-fg.png",
});

function renderAnimatedTrainerAvatar(id) {
  const foreground = Object.hasOwn(ANIMATED_TRAINER_ASSETS,id) ? ANIMATED_TRAINER_ASSETS[id] : null;
  if (!foreground) throw new Error("Unsupported animated trainer avatar.");
  const root = document.createElement("span");
  root.className = `aav aav-${id}`;
  root.setAttribute("aria-hidden","true");
  const layer = className => {
    const node = document.createElement("i");
    node.className = className;
    return node;
  };
  const image = document.createElement("img");
  image.className = "aav-fg";
  image.src = foreground;
  image.alt = "";
  image.draggable = false;
  image.decoding = "async";
  root.append(layer("aav-bg"),layer("aav-rays"),image,layer("aav-glow"),
    ...[1,2,3,4].map(index=>layer(`aav-sp s${index}`)));
  return root;
}

export function projectCoopMember(member) {
  const selected=coopAppearance(member.appearance);
  return {...member,...selected,tag:"[OFF]",
    skin:globalThis.PokeBonkCoopPresentation?.skin({...member,...selected})??null};
}

// Reuse the captured game's renderer and localized title formatter. Unknown
// artwork IDs fall back locally, never to a URL received from another player.
export function createCoopPresentation({avatar,title,pokemonName,avatars,frames}) {
  const trainerArt=new Set(avatars),frameArt=new Set(frames);
  const frame=id=>frameArt.has(id)||/^tr-(fire|grass|water|psychic|ghost|electric|geode|candy|frost|gothic|circuit|toxic)-[12]$/.test(id)||
    /^(?:s3[ci]-[123]|rv-[123])$/.test(id)?id:"";
  return Object.freeze({
    skin(member) {
      const meta=globalThis.PokeBonkNativeApp?.meta;
      if(!meta?.skinFor)return null;
      const view=Object.create(meta);
      view.profile={...meta.profile,skins:member.skins??[]};
      view.lookAvailable=()=>true;
      return view.skinFor(member.species);
    },
    avatar(member,size=36) {
      const id=member.avatar??"",selected=id.startsWith("tr:")&&!trainerArt.has(id.slice(3))?"":id;
      return avatar(selected,frame(member.frame??""),member.species,size,member.skins);
    },
    title(member) {
      if(!member.title)return "";
      try{return title(member.title,pokemonName);}catch{return "";}
    },
  });
}

export {ANIMATED_TRAINER_ASSETS,renderAnimatedTrainerAvatar};
