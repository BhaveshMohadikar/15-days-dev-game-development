export const info = {
  "title": "OrbitRescue",
  "story": "Asterion has gone silent. Three crew signals remain. Launch from the orbital station, bring the astronauts aboard and dock safely.",
  "rules": "Use short thrusts. Turn against your cyan velocity line and thrust to slow down. Interact within 52 units of each beacon, then within 60 of home at speed 85 or lower. Avoid rocks, planets and the red boundary. Empty fuel ends flight.",
  "controls": "A / D or ← / → rotate. W or ↑ thrusts. Space rescues or docks.",
  "pad": [["a", "↶"], ["w", "Thrust"], ["d", "↷"], ["space", "Rescue / Dock"]],
  "pitch": 320,
  "tag": "ASTERION   /   RESCUE FLIGHT",
  "start": "Launch Mission",
  "select": "",
  "help": "Flight Controls",
  "extra": "Mission Briefing",
  "detail": "Asterion has gone silent. Three crew signals remain. Launch from the orbital station, bring the astronauts aboard and dock safely.\n\nUse short thrusts. Turn against your cyan velocity line and thrust to slow down. Interact within 52 units of each beacon, then within 60 of home at speed 85 or lower. Avoid rocks, planets and the red boundary. Empty fuel ends flight.",
  "wave": false,
  "win": "Crew recovered",
  "loss": "Signal lost"
};
export const files = {
  "world": "backgrounds/world.webp",
  "hero": "characters/hero.svg",
  "planet": "objects/planet.svg",
  "station": "objects/station.svg",
  "rock": "objects/rock.svg",
  "crew": "characters/crew.svg"
};
const paths = ["data/solar-system"];
export async function load() {
  const parts = await Promise.all(paths.map(async path => {
    const response = await fetch(new URL('../' + path + '.json', import.meta.url));
    if (!response.ok) throw Error(path);
    return response.json();
  }));
  const levels = parts;
  for (const level of levels) {
    if (!level.name || !["planets", "rocks", "crew"].every(key => Array.isArray(level[key]))) throw Error('Invalid map');
    if (!(level.station && level.fuel > 0 && level.planets.every(p => p.r > 0 && p.mass > 0) && level.crew.length === 3)) throw Error('Invalid game data');
  }
  return levels;
}
