// Explicit 0.11.7 / Season 5 source adaptation. Unknown builds fail closed.
import {patchSnapshot as patchOffline} from "./mwqb4pwz.mjs";
import {reviewedBindings} from "./reviewed-bindings.mjs";
import {patchBundledMoodPortraits,trainerCardMoodInventory} from "./trainer-card.mjs";
import {patchNativeVersus} from "./versus.mjs";
import {patchSeason5Features} from "./season5.mjs";

export function patchSnapshot(input,{artworkNames=input.keys()}={}) {
  artworkNames=[...artworkNames];
  if(!input.get("index.html")?.toString().includes('name="pokebonk-build" content="mxa75nlj"'))
    throw Error("The 0.11.7 adapter accepts only its reviewed build.");
  const result=patchOffline(input,{bindings:reviewedBindings(input),splitServices:true,
    trainerCard:true,artworkNames,nativeVersus:true,modernFeatures:true});
  result.files.set("offline/trainer-card-mood.js",trainerCardMoodInventory(artworkNames));
  patchNativeVersus(result.files);
  patchSeason5Features(result.files,input);
  for(const [name,bytes]of result.files)if(/^assets\/.*\.js$/.test(name)&&bytes.toString().includes("portraits-mood/"))
    result.files.set(name,Buffer.from(patchBundledMoodPortraits(bytes.toString())));
  result.changed=[...result.files].filter(([name,bytes])=>/^assets\/.*\.js$/.test(name)&&input.has(name)&&
    !bytes.equals(input.get(name))).map(([name])=>name.slice(7));
  return result;
}
