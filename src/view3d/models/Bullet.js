import * as THREE from 'three';
import Bullet from '../../entities/Bullet.js';

// Balle 3D : une petite sphère jaune qui brille.
// Les balles du joueur montent ou descendent vers ce qu'il vise (ctx.aim, calculé par World3D) ;
// les autres restent à hauteur d'arme. La physique reste en 2D : ce n'est que l'image.
const GUN_HEIGHT = 35;   // hauteur du pistolet (voir Humanoid.js)
const geometry = new THREE.SphereGeometry(4, 8, 6);
const material = new THREE.MeshBasicMaterial({ color: 0xffe14d });

export default {
  for: Bullet,

  create(ctx, bullet) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = GUN_HEIGHT;
    const group = new THREE.Group();
    group.add(mesh);
    const aim = bullet.owner?.isPlayer ? ctx.aim : null;
    // pente : hauteur gagnée (ou perdue) par pixel parcouru
    const slope = aim && aim.dist > 1 ? (aim.height - GUN_HEIGHT) / aim.dist : 0;
    Object.assign(group.userData, { mesh, slope, startX: bullet.x, startY: bullet.y });
    return group;
  },

  update(ctx, group, bullet) {
    const { mesh, slope, startX, startY } = group.userData;
    const traveled = Math.hypot(bullet.x - startX, bullet.y - startY);
    mesh.position.y = Math.max(2, GUN_HEIGHT + slope * traveled);
  },
};
