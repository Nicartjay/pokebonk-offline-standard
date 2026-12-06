// Finite 0.11 Nursery assets resolved from the actual catalogs and renderers.
// This inspects syntax only; downloaded progression code is never executed.
import {nodesOf,maybeName,literal,one} from "../../scripts/source.ts";
const prop=(node,key)=>node?.properties?.find(value=>maybeName(value.key)===key)?.value;
export function nurseryResourcePlan(modules){
  const nursery=[...modules].filter(([name])=>/^assets\/daycare-.*\.js$/.test(name));
  if(!nursery.length)return [];
  one(nursery,"Nursery UI resource owner");
  const rules=one([...modules].filter(([name])=>/^assets\/buildplan-.*\.js$/.test(name)),
    "Nursery progression catalog")[1];
  const main=one([...modules].filter(([name,tree])=>/^assets\/main-.*\.js$/.test(name)&&
    nodesOf(tree,"MethodDefinition",node=>maybeName(node.key)==="signedIn").length===1),
  "Nursery scene owner")[1];
  const buildings=one(nodesOf(rules,"ArrayExpression",node=>
    ["casa","parque","huerto","puesto"].every(id=>node.elements.some(row=>literal(prop(row,"id"))===id))&&
    node.elements.every(row=>prop(row,"max")&&prop(row,"rank"))),"Nursery buildings");
  const decorations=one(nodesOf(rules,"ArrayExpression",node=>node.elements.length>1&&
    node.elements.every(row=>prop(row,"id")&&prop(row,"comfort")&&prop(row,"dust"))&&
    node.elements.some(row=>prop(row,"doll"))&&node.elements.some(row=>prop(row,"model"))),
  "Nursery decoration catalog");
  const resources=new Set(["assets/daycare/plants.png"]);
  const icon=id=>{
    if(!/^[a-z][a-z0-9-]{0,79}$/.test(id))throw Error("Unreviewed Nursery icon.");
    resources.add("assets/ui/icons/"+id+".png");
  };
  const berries=one(nodesOf(rules,"ArrayExpression",node=>node.elements.some(row=>literal(prop(row,"id"))==="aranja")&&
    node.elements.every(row=>prop(row,"flavor")&&prop(row,"hours")&&prop(row,"yield"))),"Nursery berry catalog");
  for(const row of berries.elements)icon("dcb-"+literal(prop(row,"id")));
  const jobs=one(nodesOf(rules,"ArrayExpression",node=>["j","c","k"].every(id=>
    node.elements.some(row=>literal(prop(row,"id"))===id))&&
    node.elements.every(row=>prop(row,"build")&&prop(row,"lv"))),"Nursery helper jobs");
  for(const row of jobs.elements)icon("dc-job-"+literal(prop(row,"id")));
  // dct-* is the Pokocho recipe artwork, not the translated Pokémon-type
  // labels next to the helper controls. Follow the actual recipe IDs.
  const recipes=one(nodesOf(rules,"ArrayExpression",node=>["suave","picante","dorado"].every(id=>
    node.elements.some(row=>literal(prop(row,"id"))===id))&&
    node.elements.every(row=>prop(row,"flavor")&&prop(row,"cost")&&prop(row,"hours"))),"Nursery Pokocho recipes");
  for(const row of recipes.elements)icon("dct-"+literal(prop(row,"id")));
  const model=id=>{
    if(typeof id!=="string"||!/^dc_[a-z]+(?:_[abc])?$/.test(id))throw Error("Unreviewed Nursery model identity.");
    resources.add("assets/models/"+id+".glb");
  };
  for(const row of buildings.elements){
    const id=literal(prop(row,"id"));
    if(typeof id!=="string"||!/^[a-z]+$/.test(id))throw Error("Unreviewed Nursery building.");
    resources.add("assets/daycare/b_"+id+".png");model("dc_"+id);
  }
  for(const row of decorations.elements){
    const id=literal(prop(row,"id"));
    if(typeof id!=="string"||!/^[a-z-]+$/.test(id))throw Error("Unreviewed Nursery decoration.");
    if(!prop(row,"doll"))resources.add("assets/daycare/"+id+".png");
    if(prop(row,"model"))model(literal(prop(row,"model")));
  }
  for(const node of [...nodesOf(main,"Literal"),...nodesOf(main,"TemplateLiteral")]){
    const id=literal(node);
    if(typeof id==="string"&&/^dc_[a-z]+$/.test(id))model(id);
  }
  for(const node of nodesOf(main,"BinaryExpression",node=>node.operator==="+"&&
    ["dc_slab_","dc_rock_"].includes(literal(node.left)))){
    if(node.right.type!=="MemberExpression"||literal(node.right.object)!=="abc"||!node.right.computed)
      throw Error("Unreviewed Nursery scene model variants.");
    for(const suffix of literal(node.right.object))model(literal(node.left)+suffix);
  }
  const tiles=one(nodesOf(main,"MethodDefinition",node=>maybeName(node.key)==="loadTiles"&&
    nodesOf(node,"TemplateLiteral",value=>value.quasis[0]?.value.cooked==="daycare/ground/").length===1),
  "Nursery ground textures");
  const ground=nodesOf(tiles,"CallExpression",node=>node.callee.type==="Identifier"&&
    typeof literal(node.arguments[0])==="string").map(node=>literal(node.arguments[0]));
  if(ground.length!==3||new Set(ground).size!==3)throw Error("Review Nursery ground texture list.");
  for(const id of ground){
    if(!/^[a-z]+$/.test(id))throw Error("Unreviewed Nursery ground texture.");
    resources.add("assets/daycare/ground/"+id+".png");
  }
  return [...resources].sort();
}
