export function patrol(bot, dt) {
  if (bot.wait > 0) {
    bot.wait -= dt;
    bot.state = 'WAIT';
    return;
  }
  bot.state = 'PATROL';
  const [x, y] = bot.route[bot.next];
  bot.direction = Math.atan2(y - bot.y, x - bot.x);
  if (Math.hypot(x - bot.x, y - bot.y) <= 60 * dt) {
    bot.x = x;
    bot.y = y;
    bot.wait = .6;
    bot.next = (bot.next + 1) % bot.route.length;
  } else {
    bot.x += Math.cos(bot.direction) * 60 * dt;
    bot.y += Math.sin(bot.direction) * 60 * dt;
  }
}
