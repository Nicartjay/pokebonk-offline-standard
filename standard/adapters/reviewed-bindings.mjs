// Build-time only. Match reviewed client bindings by syntax/semantics, not the
// latest minifier's private names. Unknown/ambiguous structures fail closed.
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {parse} from "acorn";
import {nodesOf, maybeName, literal, one} from "../../scripts/source.ts";
import {parseSnapshotManifest} from "../../scripts/upstream-snapshot.ts";

const parseModule = source => parse(source, {ecmaVersion: "latest", sourceType: "module"});
const sha = bytes => createHash("sha256").update(bytes).digest("hex");
const builtins = new Set(["globalThis", "window", "document", "localStorage", "console", "undefined",
  "Math", "String", "Number", "Boolean", "Object", "Array", "JSON", "Promise", "Date", "Error", "Set", "Map",
  "structuredClone", "setTimeout", "clearTimeout", "confirm", "Node", "URL", "performance"]);

function patternNames(node, names) {
  if (!node) return;
  if (node.type === "Identifier") names.add(node.name);
  else if (node.type === "RestElement") patternNames(node.argument, names);
  else if (node.type === "AssignmentPattern") patternNames(node.left, names);
  else if (node.type === "ArrayPattern") node.elements.forEach(value => patternNames(value, names));
  else if (node.type === "ObjectPattern") node.properties.forEach(value => patternNames(value.value ?? value.argument, names));
}
function boundNames(tree) {
  const names = new Set();
  function visit(node) {
    if (!node || typeof node !== "object") return;
    if (node.type === "VariableDeclarator") patternNames(node.id, names);
    if (/Function/.test(node.type ?? "")) {
      if (node.id) patternNames(node.id, names);
      node.params?.forEach(param => patternNames(param, names));
    }
    if ((node.type === "ClassDeclaration" || node.type === "ClassExpression") && node.id) patternNames(node.id, names);
    if (node.type === "CatchClause") patternNames(node.param, names);
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) value.forEach(visit); else if (value && typeof value === "object") visit(value);
    }
  }
  visit(tree);
  return names;
}
function propertyName(parent, key) {
  return parent?.type === "MemberExpression" && key === "property" && !parent.computed ||
    ["Property", "MethodDefinition"].includes(parent?.type) && key === "key" && !parent.computed;
}
function normalized(node, parent, key) {
  if (!node || typeof node !== "object") return node;
  if (Array.isArray(node)) return node.map(child => normalized(child, parent, key));
  const output = {};
  for (const [name, value] of Object.entries(node)) {
    if (["start", "end", "raw"].includes(name)) continue;
    if (node.type === "Identifier" && name === "name") output[name] = propertyName(parent, key) ? value : "_";
    else if (typeof value === "string" && /-m[\w]+\.(?:js|css)/.test(value)) output[name] = value.replace(/-[\w-]+-m[\w]+\.(?:js|css)/g, "-BUILD.js");
    else output[name] = normalized(value, node, name);
  }
  return output;
}
function moduleInfo(name, source) {
  const tree = parseModule(source), declarations = new Map(), exports = new Map(), imports = new Map();
  for (const node of tree.body) {
    if (node.type === "FunctionDeclaration" || node.type === "ClassDeclaration") declarations.set(node.id.name, node);
    if (node.type === "VariableDeclaration") for (const declaration of node.declarations) {
      if (declaration.id.type === "Identifier" && declaration.init) declarations.set(declaration.id.name, declaration.init);
    }
    if (node.type === "ImportDeclaration") for (const specifier of node.specifiers) {
      if (specifier.type === "ImportSpecifier") imports.set(specifier.local.name, {module: literal(node.source), exported: maybeName(specifier.imported)});
    }
    if (node.type === "ExportNamedDeclaration") for (const specifier of node.specifiers) {
      exports.set(maybeName(specifier.exported), maybeName(specifier.local));
    }
  }
  const shapes = new Map();
  for (const [binding, node] of declarations) {
    const shape = sha(JSON.stringify(normalized(node)));
    const group = shapes.get(shape) ?? []; group.push(binding); shapes.set(shape, group);
  }
  return {name, source, tree, declarations, exports, imports, shapes};
}
function kind(name, source) {
  const prefix = name.split("/").at(-1).split("-")[0];
  return prefix === "main" ? source.includes("async signedIn(") && source.includes("fpsCap()") &&
    source.includes("requestAnimationFrame(this.loop)") ? "main" : "bootstrap" : prefix;
}
export function reviewedBindings(input) {
  const split011=input.get("index.html")?.toString().includes('content="mxa75nlj"');
  const root = new URL("../../vendor/pokebonk-standard-0.10.20/", import.meta.url);
  const manifest = parseSnapshotManifest(JSON.parse(readFileSync(new URL("snapshot.json", root), "utf8")));
  if (manifest.digest !== "22a345dabfc541a31e9a4c0b886db81b70caa30c6603989a205a7714ac46fa60") throw new Error("Canonical adapter reference changed.");
  const previous = new Map(), current = new Map();
  for (const entry of manifest.files.filter(entry => entry.name.endsWith(".js"))) {
    const bytes = readFileSync(new URL("game/" + entry.name, root));
    if (bytes.length !== entry.bytes || sha(bytes) !== entry.sha256) throw new Error("Canonical adapter source hash mismatch.");
    const source = bytes.toString(), key = kind(entry.name, source);
    if (["menus", "main", "dom", "assets", "buildshare", "cosmetics", "moves"].includes(key)) {
      previous.set(key, moduleInfo(entry.name, source));
    }
  }
  for (const [name, bytes] of input) {
    if (!name.endsWith(".js")) continue;
    const source = bytes.toString(), originalKind = kind(name, source);
    // 0.11 splits data into URL versions, rules, looks and progression. These
    // are reviewed module roles; bindings still require unique AST contracts.
    const key=split011?({buildplan:"buildshare",buildshare:"share-ui",rules:"assets",assets:"asset-urls"}[originalKind]??originalKind):originalKind;
    if (previous.has(key) || ["math","defineProperty","looks","dexmoves"].includes(key))
      current.set(key, moduleInfo(name, source));
  }
  // The 0.10.36 lifecycle imports its old save helpers from services.
  // Index the actual local import alias by the exported declaration's shape.
  // Never treat an unrelated same-named import as a checkpoint helper.
  const main = current.get("main");
  const servicesPath = oneOrNone([...new Set([...main.imports.values()]
    .map(value => value.module).filter(name => /^\.\/services-[\w-]+\.js$/.test(name)))]);
  if (servicesPath) {
    const serviceName = "assets/" + servicesPath.slice(2);
    const services = moduleInfo(serviceName, input.get(serviceName).toString());
    const locals = new Map();
    for (const [binding, entry] of main.imports) {
      if (entry.module !== servicesPath) continue;
      const declaration = services.declarations.get(services.exports.get(entry.exported));
      if (!declaration) continue;
      main.declarations.set(binding, declaration);
      const shape = sha(JSON.stringify(normalized(declaration)));
      const group = locals.get(shape) ?? [];
      group.push(binding); locals.set(shape, group);
    }
    for (const [shape, bindings] of locals) {
      main.shapes.set(shape, [...(main.shapes.get(shape) ?? []), ...bindings]);
    }
  }
  const memo = new Map(), locations=new Map(), resolving = new Set();
  // 0.10.26 initializes App inside its module rather than exporting its class.
  // Audio also gained private-method renaming. Match its single instance by
  // the reviewed decoded-track lifecycle instead of its whole class hash.
  const audioOwners = [previous.get("dom"), current.get("dom")].map(module =>
    one([...module.declarations].filter(([, node]) => node.type === "NewExpression" &&
      node.callee?.type === "ClassExpression" && ["init","preloadTrack","playTrack","stopTrack","setVolumes"].every(key =>
        node.callee.body.body.some(method => maybeName(method.key) === key))), "decoded music lifecycle instance")[0]);
  memo.set("dom:" + audioOwners[0], audioOwners[1]);
  for (const [key, old] of previous) {
    const next = current.get(key);
    if (!next) throw new Error(`Missing reviewed module: ${key}`);
    for (const [shape, names] of old.shapes) {
      const matches = next.shapes.get(shape);
      if (names.length === 1 && matches?.length === 1) memo.set(key + ":" + names[0], matches[0]);
    }
  }
  // 0.10.31 adds the original Pokédex+ hub and cumulative collection/move
  // history. These public roles changed bodies, not their contracts. Resolve
  // each by its unique AST/content role in BOTH the canonical and new module.
  function semanticRole(key, predicate, label) {
    const owners = [previous.get(key), current.get(key)].map(module =>
      one([...module.declarations].filter(([, node]) => predicate(node)), label)[0]);
    memo.set(key + ":" + owners[0], owners[1]);
  }
  semanticRole("menus", node => node.type === "FunctionDeclaration" &&
    nodesOf(node, "TemplateLiteral", value => literal(value) === "dx-nb dx-hdbtn").length === 1 &&
    nodesOf(node, "CallExpression", call => maybeName(call.callee.property) === "researched").length === 1,
  "Pokédex entry and research-notebook controls");
  semanticRole("menus",node=>node.type==="FunctionDeclaration"&&node.params.some(param=>param.type==="RestElement")&&
    nodesOf(node,"CallExpression",call=>maybeName(call.callee.property)==="setScreen").length===1&&
    [...nodesOf(node,"Literal"),...nodesOf(node,"TemplateLiteral")].some(value=>literal(value)===".mpk-pop")&&
    nodesOf(node,"AssignmentExpression",value=>maybeName(value.left.property)==="menuCap").length===1,
  "screen mount and guarded keyboard navigation");
  semanticRole("menus",node=>node.type==="FunctionDeclaration"&&node.params.length===1&&
    nodesOf(node,"TemplateLiteral",value=>literal(value)==="tk-main").length===1&&
    nodesOf(node,"CallExpression",call=>maybeName(call.callee.property)==="claimTask").length>0,
  "daily and weekly tasks screen");
  semanticRole("menus",node=>node.type==="FunctionDeclaration"&&
    nodesOf(node,"TemplateLiteral",value=>literal(value)==="lab-wrap scroll").length===1&&
    nodesOf(node,"CallExpression",call=>maybeName(call.callee.property)==="itemsReady").length>0,
  "permanent Lab upgrades and item pool");
  semanticRole("dom", node => node.type === "FunctionDeclaration" && node.params.length === 5 &&
    nodesOf(node, "Property", value => literal(value.key) === "--s").length === 1 &&
    nodesOf(node, "TemplateLiteral", value => value.quasis[0]?.value.cooked === "av").length === 1,
  "original framed and animated avatar renderer");
  semanticRole("buildshare", node => node.type === "FunctionDeclaration" && node.params.length === 1 &&
    ["movesOff", "typesOff", "treasures", "friendship", "lastSpecies"].every(key =>
      nodesOf(node, "AssignmentExpression", value => maybeName(value.left.property) === key).length > 0),
  "normal-progression profile normalizer");
  semanticRole("buildshare", node => node.type === "FunctionDeclaration" && node.params.length === 4 &&
    ["prevKills", "prevBest", "shinyDust", "joined", "tasks", "events"].every(key =>
      nodesOf(node, "Property", value => maybeName(value.key) === key).length > 0) &&
    nodesOf(node, "MemberExpression", value => maybeName(value.property) === "wildK").length > 0,
  "earned run-reward settlement");
  semanticRole("main",node=>node.type==="FunctionDeclaration"&&node.async&&node.params.length===3&&
    nodesOf(node,"ObjectExpression",value=>["ticket","save","hash"].every(key=>
      value.properties.some(property=>maybeName(property.key)===key))&&
      !value.properties.some(property=>maybeName(property.key)==="at")&&
      value.properties.some(property=>maybeName(property.key)==="save"&&
        maybeName(property.value)===maybeName(node.params[2]))).length===1,
  "preserved manual checkpoint restoration");
  semanticRole("assets",node=>node.type==="FunctionDeclaration"&&node.params.length===1&&
    ["live","ranked","start","end","maps","next","message"].every(key=>
      nodesOf(node,"Property",property=>maybeName(property.key)===key).length>0),
  "bundled season calendar");
  // A simple module-state setter has the same syntax as other setters. Its
  // actual role is unambiguous in the reviewed main-menu entry contract.
  for (const [key, maps] of [["menus", [previous.get("menus"), current.get("menus")]]]) {
    const entries = maps.map(module => one(module.tree.body.filter(node =>
      node.type === "FunctionDeclaration" &&
      nodesOf(node, "TemplateLiteral", value => literal(value) === "mm-tiles").length === 1),
    "main-menu entry"));
    memo.set(key + ":" + entries[0].id.name, entries[1].id.name);
    const setters = maps.map(module => {
      const main = one(module.tree.body.filter(node => node.type === "FunctionDeclaration" &&
        module.source.slice(node.start, node.end).includes("`mm-tiles`")), "main-menu binding owner");
      return one(nodesOf(main, "CallExpression", node => node.callee.type === "Identifier" &&
        node.arguments.length === 1 && node.arguments[0].type === "Literal" && node.arguments[0].value === null), "menu-state setter").callee.name;
    });
    memo.set(key + ":" + setters[0], setters[1]);
    const starters = maps.map(module => {
      const main = one(module.tree.body.filter(node => node.type === "FunctionDeclaration" &&
        module.source.slice(node.start, node.end).includes("`mm-tiles`")), "regional starter gate owner");
      const gate=one(nodesOf(main,"IfStatement",node=>nodesOf(node.test,"UnaryExpression",value=>
        value.operator==="!"&&maybeName(value.argument?.property)==="starterJ").length===1),"Johto starter gate");
      return one(nodesOf(gate.test, "CallExpression", node => node.callee.type === "MemberExpression" &&
        maybeName(node.callee.property) === "every" && node.callee.object.type === "Identifier"), "regional starter array").callee.object.name;
    });
    memo.set(key + ":" + starters[0], starters[1]);
  }
  if(split011){
    // Progression gained pass XP and Hoenn rules in 0.11. Resolve each action
    // from the unchanged public Meta method's actual profile-mutating call.
    // Following its import retains the original costs, validation and rewards.
    const meta=current.get("dexmoves"),rules=current.get("buildshare");
    const settlement=previous.get("buildshare").exports.get("Ut"),
      inner=memo.get("buildshare:"+settlement);
    const wrapper=one([...rules.declarations].filter(([,node])=>node.type==="FunctionDeclaration"&&
      node.params.length===4&&nodesOf(node,"CallExpression",call=>maybeName(call.callee)===inner).length===1&&
      nodesOf(node,"MemberExpression",member=>maybeName(member.property)==="pass").length>0),
    "run settlement including original Battle Pass XP and co-op bonds")[0];
    memo.set("buildshare:"+settlement,wrapper);
    for(const [exported,method]of Object.entries({
      Jt:"buyLab",qt:"buyItem",Yt:"buyShop",Kt:"buyCosmetic",
      Wt:"archiveItem",Gt:"archiveMove",cn:"setTypesOff",sn:"setLabOff",
      Qt:"claimQuest",$t:"claimTask",an:"rerollTask",
    })){
      const owner=one(nodesOf(meta.tree,"MethodDefinition",node=>maybeName(node.key)===method),
        "progression facade "+method);
      const call=one(nodesOf(owner,"CallExpression",node=>node.callee.type==="Identifier"&&
        node.arguments[0]?.type==="MemberExpression"&&node.arguments[0].object.type==="ThisExpression"&&
        maybeName(node.arguments[0].property)==="profile"),"local "+method+" rule");
      const imported=meta.imports.get(call.callee.name);
      if(!imported||imported.module!=="./"+rules.name.split("/").at(-1))
        throw Error("Unreviewed progression rule dependency: "+method);
      const local=rules.exports.get(imported.exported);
      if(!rules.declarations.has(local))throw Error("Missing original progression rule: "+method);
      memo.set("buildshare:"+previous.get("buildshare").exports.get(exported),local);
    }
    const archive=one(nodesOf(meta.tree,"MethodDefinition",node=>maybeName(node.key)==="archiveItem"),
      "item archive eligibility");
    const eligibility=one(nodesOf(archive,"CallExpression",node=>maybeName(node.callee.property)==="has"&&
      node.callee.object.type==="Identifier"),"original archivable item catalog");
    const imported=meta.imports.get(eligibility.callee.object.name);
    const owner=one([...current.values()].filter(module=>"./"+module.name.split("/").at(-1)===imported?.module),
      "archivable item catalog dependency");
    const local=owner.exports.get(imported.exported),canonical=previous.get("assets").exports.get("Nr");
    if(!owner.declarations.has(local))throw Error("Missing archivable item catalog.");
    memo.set("assets:"+canonical,local);locations.set("assets:"+canonical,owner);
    const menu=current.get("menus"),cosmetics=current.get("cosmetics");
    const treasure=one([...menu.declarations.values()].filter(node=>node.type==="FunctionDeclaration"&&
      nodesOf(node,"TemplateLiteral",value=>literal(value)==="tz-spin").length===1),
    "Treasures currency gate");
    const price=one(nodesOf(treasure,"BinaryExpression",node=>node.operator===">="&&
      node.right.type==="Identifier"&&menu.imports.get(node.right.name)?.module===
        "./"+cosmetics.name.split("/").at(-1)),"Treasures price import");
    const priceBinding=cosmetics.exports.get(menu.imports.get(price.right.name).exported);
    if(!Number.isSafeInteger(literal(cosmetics.declarations.get(priceBinding))))
      throw Error("Unsupported Treasures price catalog.");
    memo.set("cosmetics:"+previous.get("cosmetics").exports.get("Wn"),priceBinding);
  }
  function resolve(key, name) {
    const id = key + ":" + name;
    if (memo.has(id)) return memo.get(id);
    if (resolving.has(id)) throw new Error(`Cyclic unresolved client binding: ${id}`);
    resolving.add(id);
    try {
      const old = previous.get(key), next = current.get(key), imported = old.imports.get(name);
      let target;
      if (imported) {
        const dependency = imported.module.slice(2).split("-")[0], oldDependency = previous.get(dependency);
        if (!oldDependency) throw new Error(`Unreviewed template dependency: ${id}`);
        const canonical=oldDependency.exports.get(imported.exported);
        const local = resolve(dependency, canonical),owner=locations.get(dependency+":"+canonical)??current.get(dependency);
        const exported = one([...owner.exports].filter(([, value]) => value === local), `export of ${id}`)[0];
        target = one([...next.imports].filter(([, value]) => value.module === "./" +
          owner.name.split("/").at(-1) && value.exported === exported), `import of ${id}`)[0];
      } else {
        const node = old.declarations.get(name);
        if (!node) throw new Error(`Unknown canonical template binding: ${id}`);
        const shape = sha(JSON.stringify(normalized(node))), local = boundNames(node);
        let candidates = next.shapes.get(shape) ?? [];
        // Disambiguate data maps by their already-verified array dependency,
        // rather than assuming their short exported alias stayed unchanged.
        const dependencies = nodesOf(node, "Identifier", n => !local.has(n.name) && memo.has(key + ":" + n.name));
        candidates = candidates.filter(candidate => {
          const actual = next.declarations.get(candidate), references = nodesOf(actual, "Identifier");
          const original = nodesOf(node, "Identifier");
          return dependencies.every(dependency => {
            const index = original.indexOf(dependency);
            return references[index]?.name === memo.get(key + ":" + dependency.name);
          });
        });
        if(!candidates.length){
          // 0.10.50 moves data helpers and formatters from assets to math.
          // Follow a uniquely identical reviewed declaration, not its name.
          const moved=[...current.values()].filter(module=>module!==next)
            .flatMap(module=>(module.shapes.get(shape)??[]).map(binding=>({module,binding})));
          const match=one(moved,`relocated semantic binding ${id}`);
          target=match.binding;locations.set(id,match.module);
        }else target = one(candidates, `semantic binding ${id}`);
      }
      memo.set(id, target);
      return target;
    } finally { resolving.delete(id); }
  }
  const exported = (key, canonical) => {
    const binding = previous.get(key).exports.get(canonical);
    if (!binding) throw new Error(`Missing canonical backend export ${key}.${canonical}`);
    const local = resolve(key, binding);
    return one([...(locations.get(key+":"+binding)??current.get(key)).exports].filter(([, value]) => value === local), `backend export ${key}.${canonical}`)[0];
  };
  const exportedReference=(key,canonical)=>{
    const binding=previous.get(key).exports.get(canonical);
    resolve(key,binding);
    return {file:(locations.get(key+":"+binding)??current.get(key)).name,exported:exported(key,canonical)};
  };
  return {resolve, exported,exportedReference};
}

const oneOrNone = values => values.length ? one(values, "lifecycle services module") : null;

export function bindTemplate(source, resolve, {method = false} = {}) {
  const prefix = method ? "class __StandardTemplate__{" : "";
  const wrapped = prefix + source + (method ? "}" : ""), tree = parseModule(wrapped);
  const scopes = new WeakMap(), changes = new Map();
  const root = {parent: null, bindings: new Set(), function: true};
  function collect(node, outer) {
    if (!node || typeof node !== "object") return;
    let scope = outer;
    if (/Function/.test(node.type ?? "")) {
      if (node.type === "FunctionDeclaration") patternNames(node.id, outer.bindings);
      scope = {parent: outer, bindings: new Set(), function: true};
      patternNames(node.id, scope.bindings);
      node.params?.forEach(param => patternNames(param, scope.bindings));
    } else if (["BlockStatement", "CatchClause", "ForStatement", "ForOfStatement", "ForInStatement"].includes(node.type)) {
      scope = {parent: outer, bindings: new Set(), function: false};
      if (node.type === "CatchClause") patternNames(node.param, scope.bindings);
    } else if (node.type === "ClassDeclaration" || node.type === "ClassExpression") {
      if (node.type === "ClassDeclaration") patternNames(node.id, outer.bindings);
      scope = {parent: outer, bindings: new Set(), function: false};
      patternNames(node.id, scope.bindings);
    }
    scopes.set(node, scope);
    if (node.type === "VariableDeclaration") {
      let target = scope;
      if (node.kind === "var") while (target.parent && !target.function) target = target.parent;
      node.declarations.forEach(declaration => patternNames(declaration.id, target.bindings));
    }
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) value.forEach(child => collect(child, scope));
      else if (value && typeof value === "object") collect(value, scope);
    }
  }
  collect(tree, root);
  const isBound = (name, scope) => Boolean(scope && (scope.bindings.has(name) || isBound(name, scope.parent)));
  function visit(node, parent, key) {
    if (!node || typeof node !== "object") return;
    if (node.type === "Identifier" && !isBound(node.name, scopes.get(node)) && !builtins.has(node.name) && !propertyName(parent, key)) {
      const value = resolve(node.name);
      if (!value) throw new Error(`Unresolved template reference: ${node.name}`);
      if (value !== node.name) changes.set(node.start, {start: node.start, end: node.end,
        text: parent?.type === "Property" && parent.shorthand ? `${node.name}:${value}` : value});
    }
    for (const [name, value] of Object.entries(node)) {
      if (Array.isArray(value)) value.forEach(child => visit(child, node, name));
      else if (value && typeof value === "object") visit(value, node, name);
    }
  }
  visit(tree);
  let output = wrapped;
  for (const change of [...changes.values()].sort((a, b) => b.start - a.start)) output = output.slice(0, change.start) + change.text + output.slice(change.end);
  parseModule(output);
  return method ? output.slice(prefix.length, -1) : output;
}
