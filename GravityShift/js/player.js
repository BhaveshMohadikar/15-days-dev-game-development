export const spawn = () => ({
  x: 48,
  y: 465,
  vx: 0,
  vy: 0,
  gravity: 1,
  grounded: true,
  trail: []
});
export function reverse(p) {
  p.gravity *= -1;
  p.grounded = false;
  p.support = null;
}
