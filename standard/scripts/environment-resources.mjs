// Resolve the original model, arena-pack and tiled-ground loaders from syntax.
// New maps cannot rely on an old hand-maintained minified-name/filename list.
import path from "node:path";
import {nodesOf,maybeName,literal} from "../../scripts/source.ts";
const strings=node=>node?.type==="ConditionalExpression"?[...strings(node.consequent),...strings(node.alternate)]:
  typeof literal(node)==="string"?[literal(node)]:[];
export function environmentResourcePlan(modules){
  const required=new Set(),optional=new Set(),tileFactories=new Set(),exports=new Map();
  const terrainBiomes=new Map();
  for(const [name,tree]of modules)if(/^assets\/rules-/.test(name))
    for(const row of nodesOf(tree,"ObjectExpression")){
      const field=key=>row.properties.find(node=>maybeName(node.key)===key)?.value;
      const id=literal(field("id")),shape=literal(field("shape"));
      if(typeof id!=="string"||typeof shape!=="string"||!field("sky"))continue;
      const ids=terrainBiomes.get(shape)??new Set();ids.add(id);terrainBiomes.set(shape,ids);
    }
  const biomeFor=shape=>{
    const ids=terrainBiomes.get(shape);
    if(ids?.size!==1)throw Error("Review the biome for terrain shape "+shape+".");
    return [...ids][0];
  };
  const model=id=>{
    if(!/^[a-z][a-z0-9_]{0,79}$/.test(id))throw Error("Unreviewed environment model identity.");
    required.add("assets/models/"+id+".glb");
  };
  for(const [name,tree]of modules){
    if(!name.startsWith("assets/"))continue;
    for(const call of nodesOf(tree,"CallExpression")){
      const key=maybeName(call.callee.property),args=call.arguments;
      if(["model","loadModel"].includes(key)||["place","many"].includes(key)&&call.callee.object.type==="ThisExpression")
        for(const id of strings(args[0]))model(id);
      if(key==="landmark")for(const id of strings(args[1]))model(id);
    }
    for(const property of nodesOf(tree,"Property",node=>maybeName(node.key)==="model"))
      for(const id of strings(property.value))model(id);
    if(/^assets\/(?:rules|boss)-/.test(name))for(const property of nodesOf(tree,"Property",node=>
      ["pillar","gate","shrine","portal"].includes(maybeName(node.key))))
      for(const id of strings(property.value).filter(id=>id.includes("_")))model(id);
    // Vite's lazy loadModel import uses .then(({loadModel:alias})=>alias(id)).
    for(const fn of nodesOf(tree,"ArrowFunctionExpression",node=>node.params.length===1&&node.params[0].type==="ObjectPattern")){
      const aliases=fn.params[0].properties.filter(node=>maybeName(node.key)==="loadModel"&&node.value.type==="Identifier");
      for(const alias of aliases)for(const call of nodesOf(fn.body,"CallExpression",node=>
        node.callee.type==="Identifier"&&node.callee.name===alias.value.name))
        for(const id of strings(call.arguments[0]))model(id);
    }
    if(/^assets\/rules-/.test(name)){
      for(const property of nodesOf(tree,"Property",node=>maybeName(node.key)==="pack")){
        for(const id of strings(property.value)){
          if(!/^[a-z][a-z0-9-]{0,63}$/.test(id))throw Error("Unreviewed arena environment pack.");
          for(const file of ["atlas.json","atlas.png","ground.png","cliff.png","path.png"])
            required.add(`assets/env/${id}/${file}`);
          for(const file of ["pano_far.png","pano_near.png"])optional.add(`assets/env/${id}/${file}`);
        }
      }
    }
    for(const fn of tree.body.filter(node=>node.type==="FunctionDeclaration"&&node.params.length===2&&
      nodesOf(node,"TemplateLiteral",value=>value.quasis.map(part=>part.value.cooked).join("|")==="env/|/tiles/|.png").length===1))
      tileFactories.add(name+"|"+fn.id.name);
    exports.set(name,new Map(nodesOf(tree,"ExportSpecifier").map(node=>[maybeName(node.exported),maybeName(node.local)])));
  }
  for(let round=0;round<modules.size;round++){
    let changed=false;
    for(const [name,tree]of modules)for(const declaration of tree.body.filter(node=>node.type==="ImportDeclaration")){
      const dependency=path.posix.normalize(path.posix.join(path.posix.dirname(name),literal(declaration.source)));
      for(const specifier of declaration.specifiers.filter(node=>node.type==="ImportSpecifier")){
        const source=dependency+"|"+exports.get(dependency)?.get(maybeName(specifier.imported)),target=name+"|"+specifier.local.name;
        if(tileFactories.has(source)&&!tileFactories.has(target)){tileFactories.add(target);changed=true;}
      }
    }
    if(!changed)break;
  }
  for(const [name,tree]of modules)for(const call of nodesOf(tree,"CallExpression",node=>
    node.callee.type==="Identifier"&&tileFactories.has(name+"|"+node.callee.name))){
    const id=literal(call.arguments[0]),tiles=call.arguments[1];
    const definitions=new Map(tree.body.filter(node=>node.type==="VariableDeclaration")
      .flatMap(node=>node.declarations).map(node=>[maybeName(node.id),node.init]));
    const addTiles=(id,value)=>{
      if(value?.type==="Identifier")value=definitions.get(value.name);
      if(value?.type!=="ArrayExpression"||!value.elements.length)throw Error("Unreviewed tiled-ground list.");
      for(const row of value.elements){
        const tile=literal(row);
      if(!/^[a-z][a-z0-9-]{0,63}$/.test(id)||typeof tile!=="string"||!/^[a-z][a-z0-9-]{0,63}$/.test(tile))
        throw Error("Unreviewed tiled-ground texture.");
      required.add(`assets/env/${id}/tiles/${tile}.png`);
      }
    };
    if(typeof id==="string")addTiles(id,tiles);
    else if(tiles?.type==="ConditionalExpression"){
      // Original terrain flags match the rules catalog's public shape field.
      // Resolve those actual biome IDs rather than guessing map filenames.
      const gates=nodesOf(tree,"IfStatement",node=>node.consequent.start<=call.start&&node.consequent.end>=call.end)
        .sort((a,b)=>(a.end-a.start)-(b.end-b.start));
      const remaining=new Set(nodesOf(gates[0]?.test,"MemberExpression",node=>node.object.type==="ThisExpression")
        .map(node=>maybeName(node.property)));
      let branch=tiles;
      while(branch?.type==="ConditionalExpression"){
        const flag=branch.test?.object?.type==="ThisExpression"?maybeName(branch.test.property):null;
        if(!terrainBiomes.has(flag)||!remaining.delete(flag))
          throw Error("Review the biome-specific tiled-ground selector.");
        addTiles(biomeFor(flag),branch.consequent);branch=branch.alternate;
      }
      if(remaining.size>1)throw Error("Ambiguous fallback tiled-ground biome.");
      if(remaining.size){
        const flag=[...remaining][0];
        addTiles(biomeFor(flag),branch);
      }
    }else{
      throw Error("Review the original tiled-ground loader arguments in "+name+".");
    }
  }
  for(const name of required)optional.delete(name);
  return {required:[...required].sort(),optional:[...optional].sort()};
}
