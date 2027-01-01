import { target } from './targeting.js';
export function fire(s, pad, dt) {
  const tower = pad.tower;
  if (!tower) return;
  tower.cooldown -= dt;
  if (tower.cooldown > 0) return;
  const enemy = target(pad, s.army);
  if (!enemy) return;
  tower.cooldown = tower.interval;
  s.shots.push({
    x: pad.x,
    y: pad.y - 20,
    enemy,
    tower
  });
  s.sound = 'action';
}
