import * as THREE from 'three';
import CasinoMachine from '../../entities/CasinoMachine.js';
import BlackjackMachine from '../../entities/BlackjackMachine.js';

// Machines du casino : une borne haute (slots) ou une table basse (blackjack),
// avec l'image du jeu sur le dessus et les côtés, et le nom affiché au-dessus.
const box = new THREE.BoxGeometry(1, 1, 1);

function labelSprite(text) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.font = 'bold 28px monospace';
  canvas.width = ctx.measureText(text).width + 20;
  canvas.height = 40;
  ctx.fillStyle = '#222222';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 28px monospace';
  ctx.fillStyle = '#ffd24a';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 10, 21);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex }));
  sprite.scale.set(canvas.width / 2.5, canvas.height / 2.5, 1);
  return sprite;
}

export default {
  for: CasinoMachine,

  create(ctx, machine) {
    const table = machine instanceof BlackjackMachine;
    const height = table ? 30 : 70;
    const skin = new THREE.MeshLambertMaterial({ map: ctx.texture(machine.texture.key) });
    const cabinet = new THREE.Mesh(box, skin);
    cabinet.scale.set(machine.displayWidth * 0.9, height, machine.displayHeight * 0.9);
    cabinet.position.y = height / 2;
    const group = new THREE.Group();
    group.add(cabinet);
    if (machine.constructor.label) {
      const label = labelSprite(machine.constructor.label);
      label.position.y = height + 22;
      group.add(label);
    }
    return group;
  },
};
