export function makeRoute() {
  return Array.from({ length: 6 }, (_, i) => ({
    x: Math.sin(i * 0.6) * 120,
    y: 65 + i * 6,
    z: -150 - i * 260,
  }));
}

export function landingCheck(s) {
  return Math.abs(s.x) < 18 && Math.abs(s.z) < 260
    && s.y <= 4 && s.speed < 52;
}

export function updateMission(s, route) {
  const ring = route[s.ring];
  if (ring && Math.hypot(s.x - ring.x, s.y - ring.y, s.z - ring.z) < 25) {
    s.ring += 1;
    s.score += 250;
  }
  if (s.ring === route.length && landingCheck(s)) s.state = 'landed';
}
