export const mint = '#69ffd0',
  cyan = '#53eaff',
  red = '#ff565f',
  gold = '#ffd057';
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export function box(c, x, y, w, h, color, r = 0) {
  c.fillStyle = color;
  c.beginPath();
  if (c.roundRect) c.roundRect(x, y, w, h, r);
  else c.rect(x, y, w, h);
  c.fill();
}
export function orb(c, x, y, r, color, glow = 0) {
  c.save();
  c.shadowBlur = glow;
  c.shadowColor = color;
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
  c.restore();
}
export function ring(c, x, y, r, color, width = 2) {
  c.lineWidth = width;
  c.strokeStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.stroke();
}
export function label(c, x, y, value, color = 'white', size = 14) {
  c.fillStyle = color;
  c.font = 'bold ' + size + 'px monospace';
  c.textAlign = 'center';
  c.fillText(value, x, y);
}
export function sprite(c, img, x, y, w, h = w, angle = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.drawImage(img, -w / 2, -h / 2, w, h);
  c.restore();
}
export function panel(c, [x, y, w, h], color = cyan) {
  box(c, x, y, w, h, '#060e21', 3);
  box(c, x + 2, y + 2, w - 4, h - 5, '#354460', 3);
  box(c, x + 4, y + 5, w - 8, h - 10, '#18263c', 2);
  for (let i = 10; i < w - 6; i += 44) box(c, x + i, y + 6, 3, h - 12, '#455676');
  box(c, x + 4, y + 2, w - 8, 2, color);
  box(c, x + 4, y + h - 5, w - 8, 2, color);
}
export function portal(c, p, active, t) {
  const color = active ? mint : '#94a3b8';
  orb(c, p.x, p.y, 22, '#09162a');
  ring(c, p.x, p.y, 22, color, 3);
  ring(c, p.x, p.y, 16 + Math.sin(t * 5) * 3, color);
  label(c, p.x, p.y + 4, active ? 'EXIT' : '×', color, 13);
}
export function robot(c, img, p, t, ghost = false) {
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.direction || 0);
  if (ghost) {
    c.globalAlpha = .7;
    c.shadowColor = cyan;
    c.shadowBlur = 14;
  }
  for (const side of [-1, 1]) {
    const stride = p.moving ? Math.sin(t * 21) * 4 * side : 0;
    box(c, -9 + stride, side * 13 - 3, 17, 6, ghost ? cyan : '#8492a9', 3);
  }
  sprite(c, img, 0, 0, 32);
  c.restore();
}
