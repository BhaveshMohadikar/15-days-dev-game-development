import { buy } from './economy.js';
import { siteAt } from './collision.js';
import { fire } from './tower.js';
import { march } from './enemy.js';
import { advance } from './projectile.js';
import { spawn, check } from './waves.js';
export function create(data) {
  return {
    ...data,
    pads: data.sites.map(([x, y]) => ({
      x,
      y
    })),
    choice: 0,
    cleared: 0,
    queue: [...data.waves[0]],
    army: [],
    shots: [],
    prepare: 12,
    timer: 0,
    warning: 0,
    cursor: -1
  };
}
export function update(s, k, key, dt) {
  s.warning -= dt;
  if (['1', '2', '3'].includes(key)) {
    s.choice = Number(key) - 1;
    s.selected = null;
    s.sound = 'action';
  }
  if (key === 'a' || key === 'd') {
    s.cursor = ((s.cursor < 0 ? (key === "a" ? 0 : -1) : s.cursor) + (key === 'a' ? -1 : 1) + s.pads.length) % s.pads.length;
    s.selected = s.pads[s.cursor];
  }
  if (key === 'enter' && s.selected) buy(s, s.selected);
  if (typeof key === 'object') buy(s, siteAt(s, key));
  spawn(s, dt);
  for (const enemy of s.army) march(s, enemy, dt);
  for (const pad of s.pads) fire(s, pad, dt);
  s.shots = s.shots.filter(shot => advance(s, shot, dt));
  s.army = s.army.filter(e => e.health > 0);
  check(s);
}
export function status(s) {
  const tower = s.selected?.tower || s.towers[s.choice];
  return ['Gold ' + s.gold, 'Castle ' + s.health, 'Wave ' + Math.min(5, s.cleared + 1) + '/5', s.prepare > 0 ? 'Prepare ' + Math.ceil(s.prepare) + ' s · ' + s.queue.length + ' incoming' : s.queue.length + s.army.length + ' left', s.warning > 0 ? 'Need gold' : tower.name + ' · ' + tower.damage + ' dmg / ' + tower.interval + ' s · ' + tower.range + ' range'];
}
