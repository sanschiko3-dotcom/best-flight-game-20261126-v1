export function createPlane(scene) {
  const T = globalThis.THREE;
  const group = new T.Group();
  function part(w, h, d, x, y, z, color) {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshStandardMaterial({ color, metalness: 0.2, roughness: 0.4 }));
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }
  part(3.4, 3, 14, 0, 0, 0, 0xf4c15b);
  part(23, 0.5, 4, 0, 0, -1, 0xf4d58b);
  part(9, 0.4, 2.5, 0, 1, 6, 0xecc575);
  part(0.5, 4, 3, 0, 2, 5, 0xe9ae49);
  part(2.8, 1.8, 4, 0, 2, -1, 0x294a59);
  part(1, 0.4, 1, -11, 0, -1, 0xff5544);
  part(1, 0.4, 1, 11, 0, -1, 0x65ffbf);
  const propeller = part(10, 0.25, 0.3, 0, 0, -7.5, 0x35484d);
  scene.add(group);
  return { group, propeller };
}
