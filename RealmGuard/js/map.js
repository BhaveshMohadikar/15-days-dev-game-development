import { box, sprite } from './art.js';
export function terrain(c, s, img) {
  for (const [width, color] of [[46, '#79522f'], [40, '#dbaf70']]) {
    c.beginPath();
    c.lineJoin = 'round';
    c.moveTo(...s.path[0]);
    for (const point of s.path) c.lineTo(...point);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  for (let i = 0; i < 49; i++) box(c, 600 + Math.sin(i * .22) * 12, i * 12 - 8, 39, 16, '#3297b2', 5);
  for (let x = 580; x < 659; x += 10) {
    box(c, x, 380, 10, 56, '#603916', 2);
    box(c, x + 1, 382, 8, 50, '#bc8341', 2);
  }
  sprite(c, img.castle, 890, 190, 132, 132);
  sprite(c, img.coin, 32, 42, 32);
}
