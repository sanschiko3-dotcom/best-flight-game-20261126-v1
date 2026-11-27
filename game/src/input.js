export function createInput(action) {
  const keys = new Set();
  window.addEventListener('keydown', e => {
    keys.add(e.code);
    if (!e.repeat) action(e.code);
    if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
  });
  window.addEventListener('keyup', e => keys.delete(e.code));
  return () => ({
    bank: Number(keys.has('KeyD') || keys.has('ArrowRight')) - Number(keys.has('KeyA') || keys.has('ArrowLeft')),
    throttle: Number(keys.has('KeyW') || keys.has('ArrowUp')) - Number(keys.has('KeyS') || keys.has('ArrowDown')),
    pitch: Number(keys.has('KeyE')) - Number(keys.has('KeyQ')),
    brake: keys.has('Space'),
  });
}
