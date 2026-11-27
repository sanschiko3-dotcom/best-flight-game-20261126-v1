import { mulberry32 } from './random.js';
import { makeRoute } from './missions.js';

export function buildWorld(scene, seed) {
  const T = globalThis.THREE;
  const random = mulberry32(seed);
  const route = makeRoute();
  const rings = [];
  function box(x, y, z, w, h, d, color) {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshStandardMaterial({ color }));
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  }
  scene.background = new T.Color('#9cced6');
  scene.fog = new T.Fog('#b4d5cb', 550, 2400);
  scene.add(new T.HemisphereLight(0xcceeff, 0x536b33, 2));
  const sun = new T.DirectionalLight(0xffd09a, 3);
  sun.position.set(-300, 500, -500);
  scene.add(sun);
  box(0, -4, -700, 4200, 8, 5000, 0x719d51);
  for (let i = 0; i < 180; i++) {
    const x = (random() - 0.5) * 3600;
    const z = (random() - 0.5) * 4200 - 600;
    if (Math.abs(x) < 80) continue;
    box(x, 0.2, z, 140, 0.4, 170, [0x82a85a, 0x93ad63, 0x628d48][i % 3]);
    const hill = new T.Mesh(new T.ConeGeometry(160 + random() * 180, 180 + random() * 240, 7), new T.MeshStandardMaterial({ color: 0x648958 }));
    hill.position.set(Math.sign(x) * (600 + Math.abs(x)), 50, z);
    scene.add(hill);
    if (i < 100) {
      const tree = new T.Mesh(new T.ConeGeometry(9, 32, 6), new T.MeshStandardMaterial({ color: 0x315e42 }));
      tree.position.set(x, 16, z);
      scene.add(tree);
    }
  }
  for (let i = 0; i < 80; i++) {
    box(340 + Math.sin(i * 0.15) * 95, 0.5, 500 - i * 45, 65, 1, 55, 0x65b9c0);
    box(-180, 0.6, 500 - i * 45, 12, 1, 46, 0xc0b99c);
  }
  box(0, 0.7, 0, 36, 1, 520, 0x3e5052);
  for (let z = -230; z < 250; z += 32) box(0, 1.3, z, 2, 0.1, 16, 0xffecd0);
  for (let i = 0; i < 22; i++) {
    const x = -240 - random() * 200;
    const z = -100 - random() * 500;
    box(x, 9, z, 24, 18, 20, 0xf0d7a8);
    const roof = new T.Mesh(new T.ConeGeometry(20, 12, 4), new T.MeshStandardMaterial({ color: 0xb77350 }));
    roof.position.set(x, 24, z);
    roof.rotation.y = Math.PI / 4;
    scene.add(roof);
  }
  route.forEach(p => {
    const ring = new T.Mesh(new T.TorusGeometry(25, 1.5, 8, 64), new T.MeshStandardMaterial({ color: 0xffd874, emissive: 0xffa52c, emissiveIntensity: 0.8 }));
    ring.position.set(p.x, p.y, p.z);
    scene.add(ring);
    rings.push(ring);
  });
  return { route, rings };
}
