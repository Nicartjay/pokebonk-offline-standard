// Explicit source adaptation for PokéBonk 0.10.50 / mx3w6s4u.
// No live account service or automatically accepted future build.
import {patchSnapshot as patchOffline} from "./mwqb4pwz.mjs";
import {reviewedBindings} from "./reviewed-bindings.mjs";
import {patchTrainerCardMoodPortraits,trainerCardMoodInventory} from "./trainer-card.mjs";
import {patchNativeVersus} from "./versus.mjs";

export function patchSnapshot(input,{artworkNames=input.keys()}={}) {
  artworkNames=[...artworkNames];
  if(!input.get("index.html")?.toString().includes('name="pokebonk-build" content="mx3w6s4u"'))
    throw Error("The 0.10.50 adapter accepts only its explicitly reviewed build.");
  const result=patchOffline(input,{bindings:reviewedBindings(input),splitServices:true,trainerCard:true,artworkNames,nativeVersus:true});
  const menus="assets/"+result.modules.menus;
  result.files.set(menus,Buffer.from(patchTrainerCardMoodPortraits(result.files.get(menus).toString())));
  result.files.set("offline/trainer-card-mood.js",trainerCardMoodInventory(artworkNames));
  patchNativeVersus(result.files);
  result.changed=[...result.files].filter(([name,bytes])=>/^assets\/.*\.js$/.test(name)&&input.has(name)&&
    !bytes.equals(input.get(name))).map(([name])=>name.slice(7));
  return result;
}
