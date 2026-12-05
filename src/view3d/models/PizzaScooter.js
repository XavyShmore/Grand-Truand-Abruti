import * as THREE from 'three';
import PizzaScooter from '../../pizza/PizzaScooter.js';

// Scooter de livraison 3D : deux roues, une selle, un guidon et la boîte à pizzas à l'arrière.
const box = new THREE.BoxGeometry(1, 1, 1);
const wheel = new THREE.CylinderGeometry(8, 8, 5, 16).rotateX(Math.PI / 2);
const mat = (color) => new THREE.MeshLambertMaterial({ color });
const part = (color, sx, sy, sz, x, y, z, geometry = box) => {
  const mesh = new THREE.Mesh(geometry, mat(color));
  mesh.scale.set(sx, sy, sz);
  mesh.position.set(x, y, z);
  return mesh;
};

export default {
  for: PizzaScooter,

  create() {
    const group = new THREE.Group();
    const bodyMat = mat(0xd62828);
    const body = new THREE.Mesh(box, bodyMat);
    body.scale.set(44, 10, 14);
    body.position.set(0, 14, 0);
    group.add(
      body,
      part(0x111111, 1, 1, 1, 22, 8, 0, wheel), part(0x111111, 1, 1, 1, -22, 8, 0, wheel),   // roues (avant = +x)
      part(0xd62828, 8, 18, 14, 20, 24, 0),        // avant du scooter
      part(0x222222, 4, 3, 26, 22, 34, 0),         // guidon
      part(0x111111, 20, 4, 12, -4, 21, 0),        // selle
      part(0xf4f4f4, 18, 16, 18, -20, 30, 0),      // boîte à pizzas
      part(0xd62828, 18.5, 3, 18.5, -20, 38, 0),   // couvercle
    );
    group.userData.bodyMat = bodyMat;
    return group;
  },

  update(ctx, group, scooter) {
    group.userData.bodyMat.color.setHex(scooter.wrecked ? 0x333333 : 0xd62828);
  },
};
