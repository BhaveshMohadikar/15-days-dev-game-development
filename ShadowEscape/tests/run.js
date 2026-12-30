import { create, update } from '../js/game.js';
import { load } from '../js/settings.js';
const levels = await load();
let count = 0;
function check(name, value) {
  if (!value) throw Error(name);
  document.querySelector('pre').textContent += 'PASS  ' + name + '\n';
  count++;
}
let s = create(levels[0]);
const tick = (keys = {}, action) => update(s, keys, action, 1 / 120);
import { sees } from '../js/raycasting.js';
tick({
  d: true
});
check('Movement', s.p.x > 60);
check('Patrol', s.bots[0].y > 75);
s.p.x = 135;
s.p.y = 240;
tick({
  d: true
});
check('Wall', s.p.x === 135);
const bot = {
    x: 0,
    y: 0,
    direction: 0
  },
  point = {
    x: 100,
    y: 0
  };
check('Cone', sees(bot, point, []) && !sees(bot, {
  x: 0,
  y: 100
}, []));
check('Occlusion', !sees(bot, point, [[40, -30, 5, 60]]));
s.p = {
  x: 145,
  y: 75
};
tick({}, 'e');
check('Keycard', !s.items.length);
s.p = {
  x: 755,
  y: 270
};
tick({}, 'e');
check('Door', s.open);
s.p = {
  x: 290,
  y: 200
};
for (let i = 0; i < 110; i++) tick();
check('Alert', s.result === 'loss');
document.title = count + ' passed';
