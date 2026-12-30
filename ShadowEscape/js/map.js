export function walls(s) {
  const solid = s.tiles.map(tile => tile.map(n => n * 30));
  if (!s.open) solid.push(s.door);
  return solid;
}
