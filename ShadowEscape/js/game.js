import { walk } from './player.js';
import { distance } from './art.js';
import { walls } from './map.js';
import { scan } from './enemy.js';
export function create(data) {
  return {
    ...data,
    p: {
      x: 60,
      y: 270
    },
    bots: data.routes.map(route => ({
      route,
      x: route[0][0],
      y: route[0][1],
      next: 1,
      wait: 0,
      direction: 0,
      state: 'PATROL'
    })),
    alert: 0,
    open: false,
    door: [780, 210, 30, 120],
    exit: {
      x: 900,
      y: 270
    },
    items: data.cards.map(([x, y]) => ({
      x,
      y
    }))
  };
}
export function update(s, k, key, dt) {
  walk(s.p, k, dt, walls(s));
  if (key === 'e') {
    const near = s.items.find(item => distance(item, s.p) < 48);
    if (near) {
      s.items.splice(s.items.indexOf(near), 1);
      s.sound = 'goal';
    } else if (!s.items.length && !s.open && Math.abs(s.p.x - 795) < 65 && Math.abs(s.p.y - 270) < 76) {
      s.open = true;
      s.sound = 'action';
    } else s.sound = 'hit';
  }
  scan(s, dt, walls(s));
  if (!s.result && s.open && distance(s.p, s.exit) < 30) {
    s.result = 'win';
    s.message = 'Echo reached the extraction beacon.';
  }
}
export const status = s => [s.name, 'Cards ' + (s.cards.length - s.items.length) + '/' + s.cards.length, 'Detection <progress max="1" value="' + Math.round(s.alert * 100) / 100 + '"></progress>', s.items.length ? 'E · Collect' : s.open ? 'Extract' : 'E · Open gate'];
