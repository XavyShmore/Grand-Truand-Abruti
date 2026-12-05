// Réglages de la vue 3D : tout est modifiable ici sans toucher au reste.
// Unités : 1 pixel du jeu 2D = 1 unité 3D (une case = 64).
export default {
  // Caméra à la 3e personne, par-dessus l'épaule.
  camera: {
    fov: 65,
    distance: 130,          // recul derrière le joueur
    height: 62,             // hauteur de la caméra
    shoulder: 30,           // décalage vers l'épaule droite (0 = centré)
    headHeight: 44,         // point que la caméra regarde (tête du joueur)
    lookAhead: 260,         // distance du point visé devant le joueur
    pitch: [-0.6, 0.75],    // limites pour regarder / viser en bas et en haut (radians)
    orbit: 0.8,             // combien la caméra monte quand on regarde en bas (0 = hauteur fixe)
    minAimDistance: 70,     // le joueur vise toujours au moins à cette distance devant lui
    smooth: 0.3,            // 0 = immobile, 1 = colle au joueur
    mouseSensitivity: 0.0026,
    keyTurnSpeed: 2.6,      // flèches gauche/droite (radians par seconde)
    // en voiture : caméra de poursuite derrière le char
    car: { distance: 230, height: 105, shoulder: 0, headHeight: 40, follow: 4 },
  },

  // Terrain : image de la case (TILES de map.js, CasinoMap.js…) → hauteur.
  // Un intervalle [min, max] = hauteur au hasard, fixe par case. sideColor teinte les côtés.
  tiles: {
    building: { height: [70, 170], sideColor: 0x9a9aa8 },
    water: { height: -12 },
    road: { height: 0 },
    sidewalk: { height: 5 },
    grass: { height: 3 },
    casino_wall: { height: 120, sideColor: 0xffffff },
    casino_velvet: { height: 2 },
    casino_carpet: { height: 3 },
    casino_floor: { height: 0 },
    kart_asphalt: { height: 0 },
    kart_kerb: { height: 2 },
    kart_start: { height: 1 },
    kart_grass: { height: 1 },
    kart_barrier: { height: 26, sideColor: 0xffffff },
  },
  defaultTile: { height: 0 },     // image inconnue, case où on marche
  defaultWall: { height: 100 },   // image inconnue, case mur

  // Ambiance par carte (voir MAPS dans World3D.js) ; ce qui manque vient de « scene » plus bas.
  maps: {
    city: {},
    casino: { sky: 0x1a0a1a, outside: 0x120610, fog: [500, 1500] },
    kart: { outside: 0x2f6fd6, fog: [900, 2600] },   // circuit de l'île : de l'eau tout autour
  },

  // Entités sans modèle dédié (voir models/).
  entity: {
    solidHeight: 34,        // solide : le sprite est « extrudé » en couches sur cette hauteur
    layers: 7,
    standingLift: 6,        // non solide (argent, soin…) : image debout, face à la caméra
    flatHeight: 2,          // entité dessinée sous les autres (depth < 0) : posée à plat
  },

  scene: {
    sky: 0x8fc3ea,
    outside: 0x3d6b35,      // le sol autour de la ville
    fog: [700, 2000],       // début et fin du brouillard
    ambient: 1.6,
    sun: 2.2,
    sunDirection: [-0.5, 1, 0.35],
    signHeight: 200,        // enseignes (textes au sol de GameScene, ex. CASINO) : hauteur
    signScale: 2.5,         // et grossissement
  },
};
