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

/**
 * Landing controller for the end scene: steer toward a fix on the extended
 * runway centreline (runway |x| < 18, |z| < 260, flown toward -z), hold a
 * gentle altitude, and manage speed. The last fix sits below the runway so
 * the glide keeps descending until the wheels touch.
 */
function landingControls(s, target) {
  const desired = Math.atan2(target.x - s.x, s.z - target.z);
  const error = Math.atan2(Math.sin(desired - s.heading), Math.cos(desired - s.heading));
  const speedTarget = target.y < 0 ? 46 : 55;
  const throttle = s.speed > speedTarget + 3 ? -1 : s.speed < speedTarget - 3 ? 1 : 0;
  return {
    bank: Math.max(-1, Math.min(1, error * 3)),
    pitch: Math.max(-0.6, Math.min(0.6, (target.y - s.y) * 0.02)),
    throttle,
    brake: false,
  };
}

export function stageShot(s, route, shot) {
  if (!shot || shot === 'start') return;
  s.state = 'play';
  const steps = shot === 'storm' ? 1100 : shot === 'end' ? 18000 : 320;
  // Landing pattern for the end scene: downwind, final, then a shallow
  // glide onto the runway. The autopilot flies the rings first; the pattern
  // only takes over once every gate is hit.
  const landingFixes = [
    { x: 0, y: 90, z: 600 },
    { x: 0, y: 45, z: 300 },
    { x: 0, y: -10, z: -100 },
  ];
  let fix = 0;
  for (let i = 0; i < steps; i++) {
    let controls;
    if (shot === 'end' && s.ring === route.length) {
      controls = landingControls(s, landingFixes[fix]);
      const current = landingFixes[fix];
      if (fix < landingFixes.length - 1
        && Math.hypot(s.x - current.x, s.z - current.z) < 60) fix += 1;
      if (s.y <= 4.5) controls = { bank: 0, pitch: 0, throttle: -1, brake: true };
    } else {
      controls = autopilot(s, route);
    }
    stepFlight(s, controls, 1 / 60);
    updateMission(s, route);
    if (shot === 'end' && s.state === 'landed') break;
  }
}
