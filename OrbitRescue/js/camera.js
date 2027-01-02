// Track the craft lightly so the station remains a useful reference.
export const camera = p => ({
  x: 480 - p.x * .32,
  y: 270 - p.y * .32
});
