export function gravity(p, bodies) {
  let x = 0,
    y = 0;
  for (const b of bodies) {
    const dx = b.x - p.x,
      dy = b.y - p.y;
    const r = Math.max(1, Math.hypot(dx, dy));
    const force = b.mass / (r * r + 400);
    x += force * dx / r;
    y += force * dy / r;
  }
  return {
    x,
    y
  };
}
