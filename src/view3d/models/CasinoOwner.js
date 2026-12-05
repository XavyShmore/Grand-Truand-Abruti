import * as THREE from 'three';
import CasinoOwner from '../../entities/CasinoOwner.js';

// Le proprio du casino, en caricature : complet bleu marine, longue cravate rouge,
// teint bronzé, mèche blonde balayée vers l'avant. Il pointe du doigt en marchant.
// (Ce fichier passe avant Humanoid.js : la classe la plus précise gagne.)
const box = new THREE.BoxGeometry(1, 1, 1);
const SUIT = 0x1c2a4a, SHIRT = 0xffffff, TIE = 0xc8102e, SKIN = 0xf0a56a, HAIR = 0xf3d15a, SHOES = 0x111111;

const mat = (color) => new THREE.MeshLambertMaterial({ color });
const part = (color, sx, sy, sz, x, y, z, geometry = box) => {
  const mesh = new THREE.Mesh(geometry, mat(color));
  mesh.scale.set(sx, sy, sz);
  mesh.position.set(x, y, z);
  return mesh;
};

function nameTag() {
  const canvas = document.createElement('canvas');
  canvas.width = 300; canvas.height = 76;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(20,20,20,0.85)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f3d15a';
  ctx.font = 'bold 30px monospace';
  ctx.fillText('DONALD TRUMP', 150, 33);
  ctx.fillStyle = '#ffffff';
  ctx.font = '20px monospace';
  ctx.fillText('PROPRIÉTAIRE', 150, 62);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex }));
  sprite.scale.set(75, 19, 1);
  return sprite;
}

export default {
  for: CasinoOwner,

  create() {
    const body = new THREE.Group();

    // jambes (pivot à la hanche pour marcher) et souliers
    const leg = (z) => {
      const pivot = new THREE.Group();
      pivot.position.set(0, 20, z);
      pivot.add(part(SUIT, 8, 19, 8, 0, -9.5, 0), part(SHOES, 12, 3, 8, 2, -19, 0));
      return pivot;
    };
    const legL = leg(-5.5), legR = leg(5.5);

    // corps : veston large, chemise blanche, longue cravate rouge
    const jacket = part(SUIT, 15, 24, 26, 0, 32, 0);
    const belly = part(SUIT, 6, 14, 20, 6, 27, 0);
    const shirt = part(SHIRT, 1, 14, 8, 9.2, 37, 0);
    const knot = part(TIE, 2, 3, 4, 9.9, 42, 0);
    const tie = part(TIE, 1.5, 20, 4, 9.8, 30, 0);   // descend jusqu'à la ceinture, et plus
    const collarL = part(SHIRT, 1.2, 3, 4, 8.5, 43.5, -3.5), collarR = part(SHIRT, 1.2, 3, 4, 8.5, 43.5, 3.5);

    // tête : bronzée, sourcils froncés, petite bouche pincée
    const neck = part(SKIN, 7, 4, 8, 0, 45.5, 0);
    const head = part(SKIN, 1, 1, 1, 0.5, 54, 0, new THREE.SphereGeometry(9, 18, 14));
    head.scale.set(1, 1.08, 0.95);
    const browL = part(0xd9b24a, 1, 1.5, 4, 8.3, 57, -3.5), browR = part(0xd9b24a, 1, 1.5, 4, 8.3, 57, 3.5);
    browL.rotation.x = 0.25; browR.rotation.x = -0.25;
    const eyeL = part(0x222222, 1, 1.5, 1.5, 8.6, 55, -3.2), eyeR = part(0x222222, 1, 1.5, 1.5, 8.6, 55, 3.2);
    const mouth = part(0xb55a4a, 1, 1.2, 3, 8.4, 49.5, 0);

    // la mèche blonde : calotte + gros volume balayé vers l'avant et sur le côté
    const cap = part(HAIR, 1, 1, 1, -0.5, 55.5, 0, new THREE.SphereGeometry(9.8, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2.1));
    const swoop = part(HAIR, 1, 1, 1, 4.5, 61, 1.5, new THREE.SphereGeometry(1, 16, 10));
    swoop.scale.set(10, 3.8, 9);
    swoop.rotation.z = -0.25;
    const side = part(HAIR, 1, 1, 1, 1, 58.5, 7.5, new THREE.SphereGeometry(1, 12, 8));
    side.scale.set(8, 3, 3);
    const back = part(HAIR, 1, 1, 1, -6, 53, 0, new THREE.SphereGeometry(1, 12, 8));
    back.scale.set(4, 6, 9);

    // bras : le gauche le long du corps, le droit pointe devant (« You're fired! »)
    const armL = new THREE.Group();
    armL.position.set(0, 42, -14.5);
    armL.add(part(SUIT, 7, 18, 7, 0, -9, 0), part(SKIN, 1, 1, 1, 0, -19, 0, new THREE.SphereGeometry(3.5, 10, 8)));
    const armR = new THREE.Group();
    armR.position.set(0, 42, 14.5);
    armR.add(
      part(SUIT, 7, 18, 7, 0, -9, 0),
      part(SKIN, 1, 1, 1, 0, -19, 0, new THREE.SphereGeometry(3.5, 10, 8)),
      part(SKIN, 1.6, 5, 1.6, 0, -23, 0),   // l'index tendu
    );
    armR.rotation.z = 1.35;   // bras levé vers l'avant

    body.add(legL, legR, jacket, belly, shirt, collarL, collarR, tie, knot, neck, head,
      browL, browR, eyeL, eyeR, mouth, cap, swoop, side, back, armL, armR);
    body.scale.setScalar(1.12);   // un peu plus grand que les autres

    const group = new THREE.Group();
    const tag = nameTag();
    tag.position.y = 88;
    group.add(body, tag);
    Object.assign(group.userData, { legL, legR, armR, step: 0 });
    return group;
  },

  update(ctx, group, owner, dt) {
    const { legL, legR, armR } = group.userData;
    const speed = owner.body?.velocity.length() ?? 0;
    group.userData.step += dt * Math.max(speed, 20) * 0.09;
    const swing = speed > 5 ? Math.sin(group.userData.step) * 0.5 : 0;
    legL.rotation.z = swing;
    legR.rotation.z = -swing;
    armR.rotation.z = 1.35 + Math.sin(group.userData.step * 0.6) * 0.15;   // il agite le doigt
  },
};
