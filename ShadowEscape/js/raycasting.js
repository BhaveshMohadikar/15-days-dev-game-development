// Intersect the ray with both coordinate intervals of each solid.
export function ray(bot, angle, walls) {
  const dx = Math.cos(angle) || 1e-12,
    dy = Math.sin(angle) || 1e-12;
  let reach = 165;
  for (const [x, y, w, h] of walls) {
    const a = (x - bot.x) / dx,
      b = (x + w - bot.x) / dx;
    const u = (y - bot.y) / dy,
      v = (y + h - bot.y) / dy;
    const enter = Math.max(0, Math.min(a, b), Math.min(u, v));
    if (enter <= Math.min(Math.max(a, b), Math.max(u, v))) reach = Math.min(reach, enter);
  }
  return reach;
}
export const half = .53;
export function sees(bot, p, walls) {
  const x = p.x - bot.x,
    y = p.y - bot.y,
    d = Math.hypot(x, y);
  const dot = x * Math.cos(bot.direction) + y * Math.sin(bot.direction);
  return (d < 18 || dot >= d * Math.cos(half)) && d <= ray(bot, Math.atan2(y, x), walls);
}
