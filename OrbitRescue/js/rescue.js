import { distance } from './art.js';
export function interact(s) {
  const person = s.people.find(a => distance(a, s.p) <= 52);
  if (person) {
    s.people.splice(s.people.indexOf(person), 1);
    s.sound = 'goal';
    s.note = 'Crew aboard';
  } else if (distance(s.station, s.p) > 60) s.note = 'Get closer';else if (s.people.length) s.note = 'Crew still outside';else if (s.speed > s.dockSpeed) s.note = 'Slow to ≤85';else {
    s.result = 'win';
    s.message = 'All three astronauts are home.';
  }
  s.notice = 1.4;
}
