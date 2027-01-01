export const info = {
  "title": "RealmGuard",
  "story": "The old forest stirs. Command the watchtowers of Eldoria and defend the castle through five waves before the sun sets.",
  "rules": "Select a tower, then tap a gold circle to build. Tap a tower to inspect its range. Kills earn gold. Escapes cost castle health. Protect at least one health through five waves. The first wave starts after 12 seconds.",
  "controls": "1–3 select towers. A / D cycle sites. Enter builds. Mouse or touch selects a tower and a site.",
  "pad": [["1", "Archer 75"], ["2", "Cannon 125"], ["3", "Magic 150"]],
  "pitch": 190,
  "tag": "THE WATCH OF ELDORIA",
  "start": "Begin Defense",
  "select": "",
  "help": "How to Play",
  "extra": "Tower Guide",
  "detail": "Archer · 75 gold · 12 damage every 0.7 s · range 150\nCannon · 125 gold · 35 damage every 1.8 s · range 170\nMagic · 150 gold · 24 damage every 1.1 s · range 190\n\nTowers track the furthest intruder within reach. Swift creatures outrun crawlers. Brutes cost three castle health.",
  "wave": true,
  "win": "Realm defended",
  "loss": "Castle fallen"
};
export const files = {
  "world": "backgrounds/world.webp",
  "tower0": "objects/tower0.svg",
  "enemy0": "characters/enemy0.svg",
  "tower1": "objects/tower1.svg",
  "enemy1": "characters/enemy1.svg",
  "tower2": "objects/tower2.svg",
  "enemy2": "characters/enemy2.svg",
  "castle": "objects/castle.svg",
  "coin": "objects/coin.svg"
};
const paths = ["data/battlefield", "data/towers", "data/enemies", "data/waves"];
export async function load() {
  const parts = await Promise.all(paths.map(async path => {
    const response = await fetch(new URL('../' + path + '.json', import.meta.url));
    if (!response.ok) throw Error(path);
    return response.json();
  }));
  const levels = [{
    ...parts[0],
    towers: parts[1],
    enemies: parts[2],
    waves: parts[3]
  }];
  for (const level of levels) {
    if (!level.name || !["path", "sites"].every(key => Array.isArray(level[key]))) throw Error('Invalid map');
    if (!(level.towers.every(t => t.cost > 0 && t.interval > 0) && level.enemies.every(e => e.speed > 0) && level.waves.length === 5 && level.waves.every(w => w.every(n => level.enemies[n])))) throw Error('Invalid game data');
  }
  return levels;
}
