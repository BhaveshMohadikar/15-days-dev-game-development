export function spawn(s, dt) {
  if (s.prepare > 0) {
    s.prepare -= dt;
    return;
  }
  s.timer -= dt;
  if (s.timer <= 0 && s.queue.length) {
    const type = s.queue.shift(),
      [x, y] = s.path[0];
    s.army.push({
      ...s.enemies[type],
      x,
      y,
      next: 1,
      travel: 0,
      type
    });
    s.timer = 1.22;
  }
}
export function check(s) {
  if (!s.health) {
    s.result = 'loss';
    s.message = 'The castle fell.';
    return;
  }
  if (s.army.length || s.queue.length) return;
  s.cleared++;
  s.sound = 'goal';
  if (s.cleared === s.waves.length) {
    s.result = 'win';
    s.message = 'Eldoria stands with ' + s.health + ' health.';
  } else {
    s.queue = [...s.waves[s.cleared]];
    s.prepare = 7;
    s.timer = 0;
  }
}
