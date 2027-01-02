export function engine(p, k, dt) {
  p.angle += (Number(!!k.d) - Number(!!k.a)) * 3 * dt;
  p.burning = k.w && p.fuel > 0;
  if (!p.burning) return {
    x: 0,
    y: 0
  };
  p.fuel = Math.max(0, p.fuel - dt);
  return {
    x: Math.cos(p.angle) * 110,
    y: Math.sin(p.angle) * 110
  };
}
