import {ast,nodesOf,maybeName,literal,one} from "../../scripts/source.ts";

// Inspect data literals only. Never evaluate downloaded upstream JavaScript.
export function playableRentalSpecies(source, dependencies=new Map()) {
  const modules=new Map();
  const inspect=(source,id)=>{
    const tree=ast(source),declarations=new Map(tree.body.flatMap(node=>
      node.type==="VariableDeclaration"?node.declarations.filter(node=>node.id.type==="Identifier").map(node=>[node.id.name,node.init]):[]));
    const imports=new Map(tree.body.filter(node=>node.type==="ImportDeclaration").flatMap(node=>
      node.specifiers.filter(value=>value.type==="ImportSpecifier").map(value=>[value.local.name,
        {file:literal(node.source),exported:maybeName(value.imported)}])));
    const exports=new Map(nodesOf(tree,"ExportSpecifier").map(node=>[maybeName(node.exported),maybeName(node.local)]));
    return {id,tree,declarations,imports,exports};
  };
  const main=inspect(source,"<playable>"),{tree,declarations}=main;
  const member=node=>node?.type==="ObjectExpression"&&
    ["id","kit","passive","rank"].every(key=>node.properties.some(property=>maybeName(property.key)===key));
  const roots=nodesOf(tree,"CallExpression",node=>node.callee.type==="MemberExpression"&&
    maybeName(node.callee.property)==="push"&&declarations.get(maybeName(node.callee.object))?.type==="ArrayExpression"&&
    declarations.get(maybeName(node.callee.object)).elements.length>0&&
    declarations.get(maybeName(node.callee.object)).elements.every(member));
  const push=one(roots,"rental playable-catalog append"),root=maybeName(push.callee.object);
  const visiting=new Set();
  function group(owner,name){
    const key=owner.id+":"+name;
    if(visiting.has(key))throw Error("Cyclic rental playable-catalog group.");
    visiting.add(key);
    try{
      const array=owner.declarations.get(name),reference=owner.imports.get(name);
      if(reference){
        if(!dependencies.has(reference.file))throw Error("Missing rental catalog dependency: "+reference.file);
        if(!modules.has(reference.file))modules.set(reference.file,inspect(dependencies.get(reference.file),reference.file));
        const imported=modules.get(reference.file),local=imported.exports.get(reference.exported);
        if(!local)throw Error("Unreviewed rental catalog export.");
        return group(imported,local);
      }
      if(array?.type!=="ArrayExpression")throw Error("Unsupported rental playable-catalog group.");
      return array.elements.flatMap(node=>{
        if(node?.type==="SpreadElement"&&node.argument.type==="Identifier")return group(owner,node.argument.name);
        if(!member(node))throw Error("Unsupported rental playable-catalog member.");
        return [literal(node.properties.find(property=>maybeName(property.key)==="id").value)];
      });
    }finally{visiting.delete(key);}
  }
  const ids=[...group(main,root),...push.arguments.flatMap(argument=>{
    if(argument.type!=="SpreadElement"||argument.argument.type!=="Identifier")
      throw Error("Unsupported rental playable-catalog spread.");
    return group(main,argument.argument.name);
  })];
  if(ids.length<1||ids.length>2048||ids.some(id=>!Number.isSafeInteger(id)||id<1||id>100000)||
    new Set(ids).size!==ids.length)throw Error("Invalid rental playable-catalog identifiers.");
  return ids.sort((a,b)=>a-b);
}
