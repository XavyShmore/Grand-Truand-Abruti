import * as THREE from 'three';
import Pizzeria from '../../pizza/Pizzeria.js';

// Pizzeria 3D : un comptoir sous un auvent rayé rouge et blanc, une grosse pizza en enseigne qui tourne.
const box = new THREE.BoxGeometry(1, 1, 1);
const mat = (color) => new THREE.MeshLambertMaterial({ color });
const part = (color, sx, sy, sz, x, y, z) => {
  const mesh = new THREE.Mesh(box, mat(color));
  mesh.scale.set(sx, sy, sz);
  mesh.position.set(x, y, z);
  return mesh;
};

export default {
  for: Pizzeria,

  create(ctx, shop) {
    const group = new THREE.Group();
    // tapis en damier au sol (l'image 2D)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(64, 64).rotateX(-Math.PI / 2),
      new THREE.MeshLambertMaterial({ map: ctx.texture(shop.texture.key) }),
    );
    floor.position.y = 6;
    group.add(floor);

    // comptoir, poteaux, auvent rayé
    group.add(part(0xd62828, 14, 30, 56, -22, 15, 0), part(0xf4f4f4, 15, 4, 58, -22, 32, 0));
    for (const z of [-27, 27]) group.add(part(0x5a3a22, 4, 70, 4, -22, 35, z), part(0x5a3a22, 4, 70, 4, 18, 35, z));
    for (let i = 0; i < 7; i++) {
      const stripe = part(i % 2 ? 0xf4f4f4 : 0xd62828, 48, 3, 8.5, -2, 72, -25.5 + i * 8.5);
      stripe.rotation.z = -0.18;
      group.add(stripe);
    }

    // l'enseigne : une pizza géante debout, avec pepperonis
    const sign = new THREE.Group();
    const crust = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 4, 32).rotateZ(Math.PI / 2), mat(0xe8a33d));
    const cheese = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 5, 32).rotateZ(Math.PI / 2), mat(0xf7d354));
    sign.add(crust, cheese);
    for (const [y, z] of [[8, -6], [-5, 9], [-9, -8], [4, 11], [0, 0], [12, 6]]) {
      const pep = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 6, 12).rotateZ(Math.PI / 2), mat(0xb3261e));
      pep.position.set(0, y, z);
      sign.add(pep);
    }
    sign.position.set(-2, 112, 0);
    group.add(sign);
    group.userData.sign = sign;
    return group;
  },

  update(ctx, group, shop, dt) {
    group.rotation.y = 0;   // la pizzeria ne tourne pas…
    group.userData.sign.rotation.y += dt * 1.2;   // …mais son enseigne, oui
  },
};
