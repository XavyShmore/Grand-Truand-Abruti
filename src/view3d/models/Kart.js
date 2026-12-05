import * as THREE from 'three';
import Kart from '../../kart/Kart.js';

// Kart de course 3D : châssis bas, gros pneus, pilote casqué, aileron arrière. Couleur : kart.color.
const box = new THREE.BoxGeometry(1, 1, 1);
const tire = new THREE.CylinderGeometry(7, 7, 8, 14).rotateX(Math.PI / 2);
const helmet = new THREE.SphereGeometry(7, 14, 10);
const mat = (color) => new THREE.MeshLambertMaterial({ color });
const part = (material, sx, sy, sz, x, y, z, geometry = box) => {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.scale.set(sx, sy, sz);
  mesh.position.set(x, y, z);
  return mesh;
};

export default {
  for: Kart,

  create(ctx, kart) {
    const paint = mat(kart.color);
    const black = mat(0x151515);
    const group = new THREE.Group();
    group.add(
      part(black, 46, 3, 24, 0, 5, 0),                     // châssis
      part(paint, 16, 7, 22, 16, 9, 0),                    // carénage avant
      part(paint, 8, 5, 26, 25, 7, 0),                     // nez / pare-chocs avant
      part(paint, 10, 6, 6, 0, 9, 13), part(paint, 10, 6, 6, 0, 9, -13),   // pontons
      part(black, 6, 4, 30, -24, 7, 0),                    // pare-chocs arrière
      part(black, 12, 12, 16, -6, 12, 0),                  // siège
      part(mat(0x333333), 2, 8, 10, 8, 18, 0),             // volant
      part(paint, 9, 16, 14, -4, 22, 0),                   // pilote (combinaison)
      part(mat(0xffffff), 1, 1, 1, -3, 35, 0, helmet),     // casque
      part(mat(0x111111), 3, 4, 10, 3, 35, 0),             // visière
      part(paint, 4, 10, 4, -22, 16, 9), part(paint, 4, 10, 4, -22, 16, -9),   // supports d'aileron
      part(paint, 8, 2, 30, -23, 21, 0),                   // aileron
    );
    for (const [x, z] of [[17, 14], [17, -14], [-15, 15], [-15, -15]]) group.add(part(black, 1, 1, x < 0 ? 1.2 : 1, x, 7, z, tire));
    return group;
  },

  update() {},
};
