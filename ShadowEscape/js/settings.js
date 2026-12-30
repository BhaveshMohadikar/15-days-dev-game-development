export const info = {
  "title": "ShadowEscape",
  "story": "Echo has entered an abandoned underground complex. The lights are failing, but the security patrols are still on duty. Recover the cards and get out unseen.",
  "rules": "Use E within 48 units of a yellow card. Collect every card and use E near the gold gate. Reach the green beacon. Break sight behind steel walls before detection fills. Contact also raises detection.",
  "controls": "WASD or arrows move. E collects or unlocks.",
  "pad": [["a", "←"], ["w", "↑"], ["d", "→"], ["s", "↓"], ["e", "Use"]],
  "pitch": 245,
  "tag": "ECHO   //   SECURITY FEED",
  "start": "Begin Mission",
  "select": "Mission Selection",
  "help": "Controls",
  "extra": "",
  "detail": "Echo has entered an abandoned underground complex. The lights are failing, but the security patrols are still on duty. Recover the cards and get out unseen.\n\nUse E within 48 units of a yellow card. Collect every card and use E near the gold gate. Reach the green beacon. Break sight behind steel walls before detection fills. Contact also raises detection.",
  "wave": false,
  "win": "Extracted",
  "loss": "Detected"
};
export const files = {
  "world": "backgrounds/world.webp",
  "hero": "characters/hero.svg",
  "guard": "characters/guard.svg",
  "card": "objects/card.svg"
};
const paths = ["maps/storage-wing", "maps/restricted-sector"];
export async function load() {
  const parts = await Promise.all(paths.map(async path => {
    const response = await fetch(new URL('../' + path + '.json', import.meta.url));
    if (!response.ok) throw Error(path);
    return response.json();
  }));
  const levels = parts;
  for (const level of levels) {
    if (!level.name || !["tiles", "routes", "cards"].every(key => Array.isArray(level[key]))) throw Error('Invalid map');
    if (!(level.routes.every(route => route.length > 1) && level.cards.length)) throw Error('Invalid game data');
  }
  return levels;
}
