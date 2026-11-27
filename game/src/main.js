import { STEP } from './config.js';
import { buildWorld } from './world.js';
import { createPlane } from './plane.js';
import { initialFlight, stepFlight } from './flight.js';
import { updateMission } from './missions.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { drawHud } from './hud.js';
import { stageShot } from './shots.js';

const T = globalThis.THREE;
const params = new URLSearchParams(location.search);
const renderer = new T.WebGLRenderer({ canvas: document.querySelector('#view'), antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(58, 1, 0.5, 6000);
const world = buildWorld(scene, Number(params.get('seed') || 1));
const plane = createPlane(scene);
const hud = document.querySelector('#hud');
const audio = createAudio();
let state = initialFlight();
const shot = params.get('shot');
stageShot(state, world.route, shot);
if (shot === 'storm') {
  scene.background.set('#492f56');
  scene.fog.color.set('#76516b');
  scene.fog.near = 350;
  scene.fog.far = 1500;
  scene.children.filter(object => object.isHemisphereLight).forEach(light => {
    light.color.set('#e7a9bd');
    light.groundColor.set('#292c36');
    light.intensity = 0.85;
  });
  scene.children.filter(object => object.isDirectionalLight).forEach(light => {
    light.color.set('#ff8d5b');
    light.intensity = 1.5;
    light.position.set(-500, 90, -900);
  });
}
const input = createInput(code => {
  audio.unlock();
  if (code === 'Enter') state.state = 'play';
  if (code === 'KeyR') {
    state = initialFlight();
    state.state = 'play';
  }
  if (code === 'KeyP') state.state = state.state === 'pause' ? 'play' : 'pause';
  if (code === 'KeyM') audio.mute();
});

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  hud.width = innerWidth;
  hud.height = innerHeight;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

function render() {
  plane.group.position.set(state.x, state.y, state.z);
  plane.group.rotation.set(state.pitch, -state.heading, -state.roll);
  plane.propeller.rotation.z += 0.8;
  camera.position.set(state.x - Math.sin(state.heading) * 48, state.y + 19, state.z + Math.cos(state.heading) * 48);
  camera.lookAt(state.x + Math.sin(state.heading) * 100, state.y + 4, state.z - Math.cos(state.heading) * 100);
  world.rings.forEach((ring, i) => {
    ring.visible = i >= state.ring;
    ring.material.emissiveIntensity = i === state.ring ? 1.8 : 0.2;
  });
  renderer.render(scene, camera);
  drawHud(hud, state, world.route);
}

let previous = performance.now();
let accumulator = 0;
function frame(now) {
  // Staged scenes are static: a single real render is sufficient for capture.
  if (shot) return;
  accumulator += Math.min(0.1, (now - previous) / 1000);
  previous = now;
  while (accumulator >= STEP) {
    if (!shot) {
      stepFlight(state, input(), STEP);
      updateMission(state, world.route);
    }
    accumulator -= STEP;
  }
  audio.update(state);
  render();
  requestAnimationFrame(frame);
}
render();
requestAnimationFrame(frame);
