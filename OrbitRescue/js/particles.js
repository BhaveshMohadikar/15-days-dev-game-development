export function exhaust(s, dt) {
  const p = s.p;
  for (const f of s.flames) {
    f.life -= dt;
    f.x += f.dx * dt;
    f.y += f.dy * dt;
  }
  s.flames = s.flames.filter(f => f.life > 0);
  if (p.burning) {
    const dx = Math.cos(p.angle),
      dy = Math.sin(p.angle);
    s.flames.push({
      x: p.x - 16 * dx,
      y: p.y - 16 * dy,
      life: .21,
      dx: p.vx - 95 * dx,
      dy: p.vy - 95 * dy
    });
  }
}
