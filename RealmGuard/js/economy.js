export function buy(s, pad) {
  if (!pad) return;
  s.selected = pad;
  if (pad.tower) return;
  const spec = s.towers[s.choice];
  if (s.gold < spec.cost) {
    s.sound = 'hit';
    s.warning = 1;
    return;
  }
  s.gold -= spec.cost;
  pad.tower = {
    ...spec,
    type: s.choice,
    cooldown: 0
  };
  s.sound = 'goal';
}
