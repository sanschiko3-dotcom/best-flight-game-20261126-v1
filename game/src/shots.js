import { stepFlight } from './flight.js';
import { updateMission } from './missions.js';

export function autopilot(s, route) {
  const target = route[s.ring] || { x: 0, y: 4, z: 0 };
  const desired = Math.atan2(target.x - s.x, s.z - target.z);
  const error = Math.atan2(Math.sin(desired - s.heading), Math.cos(desired - s.heading));
  return {
    bank: Math.max(-1, Math.min(1, error * 3)),
    pitch: Math.max(-1, Math.min(1, ((target.y - s.y) * 0.6 - 4) / Math.max(30, s.speed) / 0.5)),
    throttle: 0,
    brake: false,
  };
}

export function stageShot(s, route, shot) {
  if (!shot || shot === 'start') return;
  s.state = 'play';
  const steps = shot === 'storm' ? 1100 : shot === 'end' ? 20 : 320;
  for (let i = 0; i < steps; i++) {
    stepFlight(s, autopilot(s, route), 1 / 60);
    updateMission(s, route);
  }
}
