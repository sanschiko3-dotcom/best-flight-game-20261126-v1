export function initialFlight() {
  return {
    x: 0,
    y: 4,
    z: 180,
    heading: 0,
    roll: 0,
    pitch: 0,
    speed: 0,
    throttle: 0.8,
    fuel: 100,
    damage: 0,
    ring: 0,
    score: 0,
    time: 0,
    state: 'title',
  };
}

export function stepFlight(s, input, dt) {
  if (s.state !== 'play') return;
  s.time += dt;
  s.throttle = Math.max(0, Math.min(1, s.throttle + input.throttle * dt * 0.4));
  s.fuel = Math.max(0, s.fuel - dt * (0.04 + s.throttle * 0.08));
  const targetSpeed = s.fuel ? 15 + s.throttle * 65 : 20;
  s.speed += (targetSpeed - s.speed) * dt;
  s.roll += (input.bank * 0.8 - s.roll) * dt * 3;
  s.heading += s.roll * dt * 0.7;
  s.pitch += (input.pitch * 0.5 - s.pitch) * dt * 2;
  s.x += Math.sin(s.heading) * s.speed * dt;
  s.z -= Math.cos(s.heading) * s.speed * dt;
  s.y += (s.speed > 28 ? 4 + s.pitch * s.speed : -9) * dt;
  if (input.brake) s.y -= 10 * dt;
  s.stall = s.speed < 24 && s.y > 5;
  if (s.y < 4) {
    s.y = 4;
    if (Math.abs(s.x) > 18 || Math.abs(s.z) > 260) s.state = 'crash';
    if (input.brake) s.speed *= 1 - dt;
  }
}
