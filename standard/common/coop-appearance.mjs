// Public, selected cosmetics only. Never send a save, ownership inventory,
// trainer-card statistics, account identifiers or arbitrary artwork URLs.
export function coopAppearance(value = {}) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw Error("Invalid co-op appearance.");
  const text = (key, pattern) => {
    const item = value[key] ?? "";
    if (typeof item !== "string" || item.length > 64 || !pattern.test(item))
      throw Error("Invalid co-op appearance.");
    return item;
  };
  const avatar = text("avatar", /^(?:|tr:[a-z0-9-]+|mon:[1-9]\d{0,3}(?:-\d{1,4})?[scabxyefghvm]?)$/);
  const frame = text("frame", /^[a-z0-9-]*$/);
  const title = text("title", /^[a-zA-Z0-9:-]*$/);
  const skins = value.skins ?? [];
  if (!Array.isArray(skins) || skins.length > 512 ||
      skins.some(item => !Number.isInteger(item) || item === 0 || item < -999 || item >= 12000))
    throw Error("Invalid co-op Pokémon appearance.");
  return {avatar, frame, title, skins: [...new Set(skins)]};
}

export function sameCoopAppearance(a, b) {
  return JSON.stringify(coopAppearance(a)) === JSON.stringify(coopAppearance(b));
}

export function versusRoster(value=[]) {
  if(!Array.isArray(value)||value.length>512||value.some(id=>!Number.isInteger(id)||id<1||id>10000))
    throw Error("Invalid Versus selection roster.");
  return [...new Set(value)].sort((a,b)=>a-b);
}
