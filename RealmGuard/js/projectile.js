import { distance } from './art.js';
export function advance(s, shot, dt) {
  const {
    enemy,
    tower
  } = shot;
  if (enemy.health <= 0) return false;
  const d = distance(shot, enemy),
    step = tower.speed * dt;
  if (d <= step + 8) {
    enemy.health -= tower.damage;
    if (enemy.health <= 0) s.gold += enemy.reward;
    return false;
  }
  shot.x += (enemy.x - shot.x) * step / d;
  shot.y += (enemy.y - shot.y) * step / d;
  return true;
}
