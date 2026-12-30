import { patrol } from './patrol.js';
import { sees } from './raycasting.js';
export function scan(s, dt, walls) {
  let spotted = false;
  for (const bot of s.bots) {
    patrol(bot, dt);
    if (sees(bot, s.p, walls)) {
      bot.state = 'ALERT';
      spotted = true;
    }
  }
  s.alert = Math.max(0, s.alert + dt * (spotted ? 1.2 : -.65));
  if (s.alert >= 1) {
    s.result = 'loss';
    s.message = 'Security traced Echo’s signal.';
  }
}
