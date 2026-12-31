import * as THREE from 'three';

type TileRole = 'cached' | 'context' | 'decode';
type SlotState = 'empty' | 'entering' | 'seated' | 'leaving';

interface Sequence {
  id: number;
  slots: number[];
  targetLen: number;
  age: number;
  maxAge: number;
  colorKind: 'context' | 'decode';
}

interface SlotRecord {
  index: number;
  row: number;
  col: number;
  x: number;
  z: number;
  state: SlotState;
  role: TileRole;
  seqId: number | null;
  mesh: THREE.Mesh<THREE.ExtrudeGeometry, THREE.MeshStandardMaterial>;
  socketHighlight: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  animT: number;
  animDuration: number;
  animDelay: number;
  coolT: number;
  ageInSeat: number;
  hoverLift: number;
  fromColor: THREE.Color;
  fromRoughness: number;
  fromMetalness: number;
}

interface Palette {
  trayTop: number;
  trayBody: number;
  trayRoughness: number;
  trayMetalness: number;
  wellFloor: number;
  wellWall: number;
  cached: number;
  context: number;
  decode: number;
  gridColor: string;
  keyIntensity: number;
  rimIntensity: number;
  fillIntensity: number;
  shadowOpacity: number;
  aoOpacity: number;
  envBrightness: number;
  hoverColor: number;
}

const DARK_PALETTE: Palette = {
  trayTop: 0x26292e,
  trayBody: 0x1a1d21,
  trayRoughness: 0.52,
  trayMetalness: 0.42,
  wellFloor: 0x0b0c0e,
  wellWall: 0x16181c,
  cached: 0x3b3f47,
  context: 0xeae5d9,
  decode: 0x8fc78f,
  gridColor: 'rgba(236, 235, 230, 0.045)',
  keyIntensity: 2.1,
  rimIntensity: 1.15,
  fillIntensity: 0.65,
  shadowOpacity: 0.52,
  aoOpacity: 0.62,
  envBrightness: 1.0,
  hoverColor: 0x93c993,
};

const LIGHT_PALETTE: Palette = {
  trayTop: 0xd8d3c6,
  trayBody: 0xc2bcb0,
  trayRoughness: 0.58,
  trayMetalness: 0.16,
  wellFloor: 0xb1ab9c,
  wellWall: 0xc4beb0,
  cached: 0x4b4e49,
  context: 0xfcfaf5,
  decode: 0x358252,
  gridColor: 'rgba(27, 29, 26, 0.065)',
  keyIntensity: 1.95,
  rimIntensity: 0.85,
  fillIntensity: 0.85,
  shadowOpacity: 0.25,
  aoOpacity: 0.28,
  envBrightness: 1.15,
  hoverColor: 0x2f7a4a,
};

function easeOutQuint(t: number): number {
  return 1 - Math.pow(1 - t, 5);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function createRoundedHolePath(cx: number, cy: number, width: number, height: number, radius: number): THREE.Path {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  // Explicit clockwise rounded hole inside counter-clockwise outer shape
  const hole = new THREE.Path();
  hole.moveTo(cx - hw + r, cy + hh);
  hole.lineTo(cx + hw - r, cy + hh);
  hole.quadraticCurveTo(cx + hw, cy + hh, cx + hw, cy + hh - r);
  hole.lineTo(cx + hw, cy - hh + r);
  hole.quadraticCurveTo(cx + hw, cy - hh, cx + hw - r, cy - hh);
  hole.lineTo(cx - hw + r, cy - hh);
  hole.quadraticCurveTo(cx - hw, cy - hh, cx - hw, cy - hh + r);
  hole.lineTo(cx - hw, cy + hh - r);
  hole.quadraticCurveTo(cx - hw, cy + hh, cx - hw + r, cy + hh);
  return hole;
}

// Procedural studio softbox environment so metallic bevels and matte ceramic catch real highlights
function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x141619);

  // Soft overhead main studio diffuser
  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 18),
    new THREE.MeshBasicMaterial({ color: 0xf4f1ea, side: THREE.DoubleSide })
  );
  topBox.position.set(-4, 11, 5);
  topBox.lookAt(0, 0, 0);
  envScene.add(topBox);

  // Subtle side rim strip for crisp machined edge catch-light
  const rimStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 5),
    new THREE.MeshBasicMaterial({ color: 0xcfdac9, side: THREE.DoubleSide })
  );
  rimStrip.position.set(11, 5, -7);
  rimStrip.lookAt(0, 0, 0);
  envScene.add(rimStrip);

  // Gentle warm bounce panel
  const fillPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 8),
    new THREE.MeshBasicMaterial({ color: 0x3b3e42, side: THREE.DoubleSide })
  );
  fillPanel.position.set(-9, 3, -9);
  fillPanel.lookAt(0, 0, 0);
  envScene.add(fillPanel);

  const rt = pmrem.fromScene(envScene, 0.045);
  pmrem.dispose();
  topBox.geometry.dispose();
  (topBox.material as THREE.Material).dispose();
  rimStrip.geometry.dispose();
  (rimStrip.material as THREE.Material).dispose();
  fillPanel.geometry.dispose();
  (fillPanel.material as THREE.Material).dispose();
  return rt.texture;
}

// Soft radial ambient occlusion contact shadow texture under the machined tray
function buildContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.14, size / 2, size / 2, size * 0.49);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  grad.addColorStop(0.58, 'rgba(0, 0, 0, 0.38)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

// Ultra-faint architectural drafting grid fading radially into the background
function buildSubtleFloorGridTexture(gridColor: string): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  const step = 32;
  ctx.beginPath();
  for (let i = 0; i <= size; i += step) {
    ctx.moveTo(i + 0.5, 0);
    ctx.lineTo(i + 0.5, size);
    ctx.moveTo(0, i + 0.5);
    ctx.lineTo(size, i + 0.5);
  }
  ctx.stroke();

  // Radial alpha vignette so the grid dissolves smoothly into the card edges
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.49);
  mask.addColorStop(0, 'rgba(255, 255, 255, 1)');
  mask.addColorStop(0.65, 'rgba(255, 255, 255, 0.55)');
  mask.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export interface KvTrayOptions {
  container: HTMLElement;
  canvas: HTMLCanvasElement;
  pagesReadout: HTMLElement | null;
  hintEl: HTMLElement | null;
}

export function mountKvCacheTray({ container, canvas, pagesReadout, hintEl }: KvTrayOptions): () => void {
  // Chunky, sculptural 4x6 (24 physical pages) layout for tactile readability
  const COLS = 6;
  const ROWS = 4;
  const STEP = 1.18;
  const HOLE_SIZE = 0.96;
  const TILE_SIZE = 0.84;
  const TILE_DEPTH = 0.25;
  const SEATED_Y = 0.145;
  const SPAWN_Y = 1.18;
  const EVICT_Y = 1.24;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const getTheme = (): 'dark' | 'light' =>
    document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  let palette = getTheme() === 'light' ? LIGHT_PALETTE : DARK_PALETTE;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    container.classList.add('kv-fallback');
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const studioEnv = buildStudioEnvironment(renderer);
  scene.environment = studioEnv;
  scene.environmentIntensity = palette.envBrightness;

  // Rock-steady architectural isometric camera (NEVER wobbles on scroll or mouse drift)
  const camera = new THREE.PerspectiveCamera(25, 1, 0.1, 60);
  const baseRadius = 13.8;
  const baseAzimuth = Math.PI * 0.24; // ~43 deg
  const basePolar = Math.PI * 0.31; // ~56 deg

  // Soft gallery studio lighting
  const hemiLight = new THREE.HemisphereLight(0xf6f3ec, 0x16181c, palette.fillIntensity);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffdf8, palette.keyIntensity);
  keyLight.position.set(-6.5, 12.5, 7.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 28;
  const d = 6.2;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0006;
  keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 3;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xdbe8db, palette.rimIntensity);
  rimLight.position.set(8.0, 5.5, -7.5);
  scene.add(rimLight);

  const trayWidth = COLS * STEP + 0.78;
  const trayDepth = ROWS * STEP + 0.78;

  // Faint drafting grid on the studio floor beneath the tray
  let floorGridTex = buildSubtleFloorGridTexture(palette.gridColor);
  const floorGridGeo = new THREE.PlaneGeometry(18, 18);
  const floorGridMat = new THREE.MeshBasicMaterial({
    map: floorGridTex,
    transparent: true,
    depthWrite: false,
  });
  const floorGrid = new THREE.Mesh(floorGridGeo, floorGridMat);
  floorGrid.rotation.x = -Math.PI / 2;
  floorGrid.position.y = -0.255;
  scene.add(floorGrid);

  // Baked soft contact ambient occlusion under the tray
  const aoTex = buildContactShadowTexture();
  const aoGeo = new THREE.PlaneGeometry(trayWidth + 2.1, trayDepth + 2.1);
  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    opacity: palette.aoOpacity,
    depthWrite: false,
  });
  const aoPlane = new THREE.Mesh(aoGeo, aoMat);
  aoPlane.rotation.x = -Math.PI / 2;
  aoPlane.position.y = -0.25;
  scene.add(aoPlane);

  // Real dynamic shadow catcher for hovering tiles + tray edge
  const shadowPlaneGeo = new THREE.PlaneGeometry(20, 20);
  const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: palette.shadowOpacity });
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.245;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  const trayGroup = new THREE.Group();
  scene.add(trayGroup);

  const startX = -((COLS - 1) * STEP) / 2;
  const startZ = -((ROWS - 1) * STEP) / 2;

  // 1. Solid machined dark well floor (bottom half of tray)
  const baseShape = createRoundedRectShape(trayWidth, trayDepth, 0.48);
  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 4,
    curveSegments: 16,
  });
  baseGeo.rotateX(-Math.PI / 2);
  baseGeo.center();

  const baseMat = new THREE.MeshStandardMaterial({
    color: palette.wellFloor,
    roughness: 0.86,
    metalness: 0.14,
  });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.y = -0.11;
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  trayGroup.add(baseMesh);

  // 2. TRUE MILLED TOP PLATE WITH 24 ACTUAL RECESSED CUTOUT HOLES!
  // Extruding a plate with genuine rounded-square holes makes empty sockets look physically carved into aluminum.
  const topPlateShape = createRoundedRectShape(trayWidth, trayDepth, 0.48);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cx = startX + c * STEP;
      // Note: after rotateX(-PI/2), shape Y maps to -Z, so pass -z here
      const cy = -(startZ + r * STEP);
      topPlateShape.holes.push(createRoundedHolePath(cx, cy, HOLE_SIZE, HOLE_SIZE, 0.16));
    }
  }

  const topPlateGeo = new THREE.ExtrudeGeometry(topPlateShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.042,
    bevelSegments: 5,
    curveSegments: 14,
  });
  topPlateGeo.rotateX(-Math.PI / 2);
  topPlateGeo.center();

  const topPlateMat = new THREE.MeshStandardMaterial({
    color: palette.trayTop,
    roughness: palette.trayRoughness,
    metalness: palette.trayMetalness,
  });
  const topPlateMesh = new THREE.Mesh(topPlateGeo, topPlateMat);
  topPlateMesh.position.y = 0.04;
  topPlateMesh.castShadow = true;
  topPlateMesh.receiveShadow = true;
  trayGroup.add(topPlateMesh);

  // 3. Shared chunky ceramic tile geometry with smooth chamfered shoulders
  const tileShape = createRoundedRectShape(TILE_SIZE, TILE_SIZE, 0.15);
  const tileGeo = new THREE.ExtrudeGeometry(tileShape, {
    depth: TILE_DEPTH,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.052,
    bevelSegments: 5,
    curveSegments: 14,
  });
  tileGeo.rotateX(-Math.PI / 2);
  tileGeo.center();

  const hitGeo = new THREE.BoxGeometry(STEP * 0.9, 0.55, STEP * 0.9);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitMeshes: THREE.Mesh[] = [];

  const highlightGeo = new THREE.PlaneGeometry(HOLE_SIZE * 0.78, HOLE_SIZE * 0.78);
  highlightGeo.rotateX(-Math.PI / 2);

  const slots: SlotRecord[] = [];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const index = r * COLS + c;
      const x = startX + c * STEP;
      const z = startZ + r * STEP;

      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.position.set(x, 0.22, z);
      hit.userData.slotIndex = index;
      trayGroup.add(hit);
      hitMeshes.push(hit);

      // Subtle floor highlight when hovering an empty machined socket
      const hlMat = new THREE.MeshBasicMaterial({
        color: palette.hoverColor,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const socketHighlight = new THREE.Mesh(highlightGeo, hlMat);
      socketHighlight.position.set(x, 0.025, z);
      trayGroup.add(socketHighlight);

      const mat = new THREE.MeshStandardMaterial({
        color: palette.cached,
        roughness: 0.62,
        metalness: 0.08,
        transparent: false,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(tileGeo, mat);
      mesh.position.set(x, SPAWN_Y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.visible = false;
      trayGroup.add(mesh);

      slots.push({
        index,
        row: r,
        col: c,
        x,
        z,
        state: 'empty',
        role: 'cached',
        seqId: null,
        mesh,
        socketHighlight,
        animT: 0,
        animDuration: 0.72,
        animDelay: 0,
        coolT: 0,
        ageInSeat: 0,
        hoverLift: 0,
        fromColor: new THREE.Color(palette.cached),
        fromRoughness: 0.52,
        fromMetalness: 0.04,
      });
    }
  }

  const roleColor = (role: TileRole): number => {
    if (role === 'decode') return palette.decode;
    if (role === 'context') return palette.context;
    return palette.cached;
  };

  const applyTileFinish = (slot: SlotRecord) => {
    slot.mesh.material.color.setHex(roleColor(slot.role));
    slot.mesh.material.roughness = slot.role === 'cached' ? 0.64 : 0.48;
    slot.mesh.material.metalness = slot.role === 'cached' ? 0.14 : 0.03;
    slot.fromColor.copy(slot.mesh.material.color);
    slot.fromRoughness = slot.mesh.material.roughness;
    slot.fromMetalness = slot.mesh.material.metalness;
  };

  const setTileTranslucent = (slot: SlotRecord, translucent: boolean) => {
    if (slot.mesh.material.transparent !== translucent) {
      slot.mesh.material.transparent = translucent;
      slot.mesh.material.depthWrite = !translucent;
      slot.mesh.material.needsUpdate = true;
    }
  };

  let lastReportedCount = -1;
  const updateReadout = () => {
    const activeCount = slots.filter((s) => s.state === 'seated' || s.state === 'entering').length;
    if (activeCount !== lastReportedCount) {
      lastReportedCount = activeCount;
      if (pagesReadout) {
        pagesReadout.textContent = String(activeCount);
      }
    }
  };

  let nextSeqId = 1;
  const sequences: Sequence[] = [];

  const getEmptySlots = (): SlotRecord[] => slots.filter((s) => s.state === 'empty');

  const allocateSlot = (
    slot: SlotRecord,
    role: TileRole,
    seqId: number | null,
    instant = false,
    delay = 0
  ) => {
    slot.role = role;
    slot.seqId = seqId;
    slot.ageInSeat = 0;
    slot.coolT = 0;
    slot.hoverLift = 0;
    applyTileFinish(slot);

    if (instant) {
      slot.state = 'seated';
      slot.animT = 1;
      slot.animDelay = 0;
      setTileTranslucent(slot, false);
      slot.mesh.visible = true;
      slot.mesh.material.opacity = 1;
      slot.mesh.position.set(slot.x, SEATED_Y, slot.z);
      slot.mesh.scale.setScalar(1);
    } else {
      slot.state = 'entering';
      slot.animT = 0;
      slot.animDuration = 0.74;
      slot.animDelay = delay;
      setTileTranslucent(slot, true);
      slot.mesh.visible = delay === 0;
      slot.mesh.material.opacity = 0;
      slot.mesh.position.set(slot.x, SPAWN_Y, slot.z);
      slot.mesh.scale.setScalar(0.95);
    }
    updateReadout();
  };

  const evictSlot = (slot: SlotRecord, instant = false, delay = 0) => {
    if (slot.state === 'empty' || slot.state === 'leaving') return;
    slot.seqId = null;
    if (instant) {
      slot.state = 'empty';
      setTileTranslucent(slot, false);
      slot.mesh.visible = false;
      updateReadout();
      return;
    }
    slot.state = 'leaving';
    slot.animT = 0;
    slot.animDuration = 0.58;
    slot.animDelay = delay;
    if (delay === 0) {
      setTileTranslucent(slot, true);
    }
    updateReadout();
  };

  const seedInitialState = () => {
    // Balanced, editorial initial composition (13/24 pages seated)
    const initialPlan: Array<{ indices: number[]; role: TileRole }> = [
      { indices: [0, 3, 8, 15], role: 'cached' },
      { indices: [5, 10, 18, 22], role: 'cached' },
      { indices: [2, 13, 19], role: 'context' },
      { indices: [7, 16], role: 'decode' },
    ];

    initialPlan.forEach((group, gIdx) => {
      const seq: Sequence = {
        id: nextSeqId++,
        slots: [...group.indices],
        targetLen: group.indices.length + (gIdx >= 2 ? 2 : 0),
        age: gIdx < 2 ? 4 : 1,
        maxAge: gIdx < 2 ? 7 + gIdx * 2 : 10,
        colorKind: group.role === 'decode' ? 'decode' : 'context',
      };
      sequences.push(seq);
      group.indices.forEach((idx) => {
        allocateSlot(slots[idx], group.role, seq.id, true);
      });
    });

    if (!reducedMotion) {
      const free = getEmptySlots();
      if (free.length > 0) {
        const pick = free[Math.floor(free.length / 2)];
        const activeSeq = sequences[sequences.length - 1];
        activeSeq.slots.push(pick.index);
        allocateSlot(pick, 'decode', activeSeq.id, false, 0.35);
      }
    }
    updateReadout();
  };

  const stepScheduler = () => {
    sequences.forEach((seq) => {
      seq.age += 1;
    });

    const occupiedCount = slots.filter((s) => s.state === 'seated' || s.state === 'entering').length;

    const readyToEvict = sequences.find((s) => s.age >= s.maxAge);
    if ((occupiedCount >= 17 && sequences.length > 2) || (readyToEvict && occupiedCount > 10)) {
      const victim = readyToEvict || sequences[0];
      const idxInList = sequences.indexOf(victim);
      if (idxInList >= 0) sequences.splice(idxInList, 1);

      victim.slots.forEach((slotIdx, i) => {
        const slot = slots[slotIdx];
        if (slot && slot.seqId === victim.id) {
          evictSlot(slot, false, i * 0.12);
        }
      });
      return;
    }

    const free = getEmptySlots();
    if (free.length === 0) return;

    const growing = sequences.find((s) => s.slots.length < s.targetLen);
    if (growing) {
      const pick = free[Math.floor(Math.random() * free.length)];
      growing.slots.push(pick.index);
      allocateSlot(pick, growing.colorKind, growing.id, false, 0);
      return;
    }

    if (sequences.length < 4 && free.length >= 2) {
      const kind: 'context' | 'decode' = Math.random() > 0.45 ? 'decode' : 'context';
      const seq: Sequence = {
        id: nextSeqId++,
        slots: [],
        targetLen: 3 + Math.floor(Math.random() * 2),
        age: 0,
        maxAge: 7 + Math.floor(Math.random() * 5),
        colorKind: kind,
      };
      sequences.push(seq);
      const pick = free[Math.floor(Math.random() * free.length)];
      seq.slots.push(pick.index);
      allocateSlot(pick, kind, seq.id, false, 0);
    }
  };

  const syncTheme = () => {
    palette = getTheme() === 'light' ? LIGHT_PALETTE : DARK_PALETTE;
    topPlateMat.color.setHex(palette.trayTop);
    topPlateMat.roughness = palette.trayRoughness;
    topPlateMat.metalness = palette.trayMetalness;
    baseMat.color.setHex(palette.wellFloor);
    keyLight.intensity = palette.keyIntensity;
    rimLight.intensity = palette.rimIntensity;
    hemiLight.intensity = palette.fillIntensity;
    shadowPlaneMat.opacity = palette.shadowOpacity;
    aoMat.opacity = palette.aoOpacity;
    scene.environmentIntensity = palette.envBrightness;

    const nextGridTex = buildSubtleFloorGridTexture(palette.gridColor);
    floorGridMat.map = nextGridTex;
    floorGridMat.needsUpdate = true;
    floorGridTex.dispose();
    floorGridTex = nextGridTex;

    slots.forEach((s) => {
      s.socketHighlight.material.color.setHex(palette.hoverColor);
      applyTileFinish(s);
    });
    renderOnce();
  };

  const themeObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.attributeName === 'data-theme') {
        syncTheme();
        break;
      }
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  // Rock-steady camera framing (zero scroll wobble)
  const updateCameraPosition = (distance: number) => {
    const sinP = Math.sin(basePolar);
    camera.position.set(
      distance * sinP * Math.sin(baseAzimuth),
      distance * Math.cos(basePolar),
      distance * sinP * Math.cos(baseAzimuth)
    );
    camera.lookAt(0, 0.02, 0);
  };

  const updateSize = () => {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const aspectScale = Math.max(1, 1.32 / Math.max(0.75, camera.aspect));
    const cameraDistance = baseRadius * aspectScale;
    camera.updateProjectionMatrix();
    updateCameraPosition(cameraDistance);
    renderOnce();
  };

  const resizeObserver = new ResizeObserver(updateSize);
  resizeObserver.observe(container);

  // Tactile tile-level hover + tap-to-allocate/evict (camera stays completely steady!)
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  let pointerDownPos: { x: number; y: number } | null = null;
  let userInteracted = false;
  let hoveredSlotIndex: number | null = null;
  let lastHoverCheck = 0;

  const setPointerFromEvent = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastHoverCheck < 40) return;
    lastHoverCheck = now;

    setPointerFromEvent(e);
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    if (hits.length > 0) {
      hoveredSlotIndex = (hits[0].object.userData.slotIndex as number) ?? null;
      canvas.style.cursor = 'pointer';
    } else {
      hoveredSlotIndex = null;
      canvas.style.cursor = 'default';
    }
  };

  const onPointerLeave = () => {
    hoveredSlotIndex = null;
    canvas.style.cursor = 'default';
  };

  const onPointerDown = (e: PointerEvent) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!pointerDownPos) return;
    const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    pointerDownPos = null;
    if (moved > 9) return;

    setPointerFromEvent(e);
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    if (hits.length === 0) return;

    const slotIdx = hits[0].object.userData.slotIndex as number | undefined;
    if (slotIdx === undefined) return;
    const slot = slots[slotIdx];
    if (!slot) return;

    if (!userInteracted) {
      userInteracted = true;
      hintEl?.classList.add('is-used');
    }

    if (slot.state === 'empty') {
      const role: TileRole = Math.random() > 0.45 ? 'decode' : 'context';
      const seq: Sequence = {
        id: nextSeqId++,
        slots: [slot.index],
        targetLen: 1,
        age: 0,
        maxAge: 8,
        colorKind: role === 'decode' ? 'decode' : 'context',
      };
      sequences.push(seq);
      allocateSlot(slot, role, seq.id, reducedMotion, 0);
      renderOnce();
    } else if (slot.state === 'seated') {
      if (slot.seqId !== null) {
        const seq = sequences.find((s) => s.id === slot.seqId);
        if (seq) {
          seq.slots = seq.slots.filter((i) => i !== slot.index);
        }
      }
      evictSlot(slot, reducedMotion, 0);
      renderOnce();
    }
  };

  canvas.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
  canvas.addEventListener('pointerup', onPointerUp);

  let rafId = 0;
  let isVisible = true;
  let lastTime = performance.now();
  let schedulerAccum = 0;

  const targetCachedColor = new THREE.Color();

  const renderOnce = () => {
    renderer.render(scene, camera);
  };

  const animate = (now: number) => {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }

    rafId = requestAnimationFrame(animate);
    const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    if (!reducedMotion) {
      schedulerAccum += dt;
      if (schedulerAccum >= 2.35) {
        schedulerAccum = 0;
        stepScheduler();
      }
    }

    targetCachedColor.setHex(palette.cached);
    const hoverAlpha = 1 - Math.exp(-12 * dt);

    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      const isHovered = hoveredSlotIndex === i;

      // Subtle socket highlight when hovering an empty machined slot
      const targetHl = isHovered && s.state === 'empty' ? 0.16 : 0;
      s.socketHighlight.material.opacity += (targetHl - s.socketHighlight.material.opacity) * hoverAlpha;

      if (s.state === 'entering') {
        if (s.animDelay > 0) {
          s.animDelay -= dt;
          if (s.animDelay > 0) continue;
          s.mesh.visible = true;
        }

        s.animT = Math.min(1, s.animT + dt / s.animDuration);
        const eased = easeOutQuint(s.animT);
        s.mesh.position.y = SPAWN_Y + (SEATED_Y - SPAWN_Y) * eased;
        s.mesh.scale.setScalar(0.95 + 0.05 * eased);
        s.mesh.material.opacity = Math.min(1, s.animT / 0.3);

        if (s.animT >= 1) {
          s.state = 'seated';
          s.mesh.position.y = SEATED_Y;
          s.mesh.scale.setScalar(1);
          s.mesh.material.opacity = 1;
          setTileTranslucent(s, false);
        }
      } else if (s.state === 'seated') {
        // Gentle keycap-like tactile hover lift (+0.045) ONLY on the specific tile under cursor
        const targetLift = isHovered && !reducedMotion ? 0.045 : 0;
        s.hoverLift += (targetLift - s.hoverLift) * hoverAlpha;
        s.mesh.position.y = SEATED_Y + s.hoverLift;

        if (!reducedMotion && s.role !== 'cached') {
          s.ageInSeat += dt;
          if (s.ageInSeat > 9.5) {
            s.coolT = Math.min(1, (s.ageInSeat - 9.5) / 3.0);
            const t = easeInOutCubic(s.coolT);
            s.mesh.material.color.copy(s.fromColor).lerp(targetCachedColor, t);
            s.mesh.material.roughness = s.fromRoughness + (0.64 - s.fromRoughness) * t;
            s.mesh.material.metalness = s.fromMetalness + (0.14 - s.fromMetalness) * t;
            if (s.coolT >= 1) {
              s.role = 'cached';
              applyTileFinish(s);
            }
          }
        }
      } else if (s.state === 'leaving') {
        if (s.animDelay > 0) {
          s.animDelay -= dt;
          if (s.animDelay > 0) continue;
          setTileTranslucent(s, true);
        }

        s.animT = Math.min(1, s.animT + dt / s.animDuration);
        const eased = easeInOutCubic(s.animT);
        s.mesh.position.y = SEATED_Y + s.hoverLift + (EVICT_Y - SEATED_Y) * eased;
        s.mesh.scale.setScalar(1 - 0.07 * eased);
        s.mesh.material.opacity = Math.max(0, 1 - Math.max(0, (s.animT - 0.22) / 0.78));

        if (s.animT >= 1) {
          s.state = 'empty';
          s.hoverLift = 0;
          s.mesh.visible = false;
          s.mesh.material.opacity = 1;
          setTileTranslucent(s, false);
        }
      }
    }

    renderer.render(scene, camera);
  };

  const startLoop = () => {
    if (!rafId && isVisible && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  };

  const visObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isVisible = Boolean(entry?.isIntersecting);
      if (isVisible) startLoop();
    },
    { threshold: 0.02 }
  );
  visObserver.observe(container);

  const onVisibilityChange = () => {
    if (!document.hidden && isVisible) startLoop();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  seedInitialState();
  updateSize();
  startLoop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    visObserver.disconnect();
    resizeObserver.disconnect();
    themeObserver.disconnect();
    document.removeEventListener('visibilitychange', onVisibilityChange);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointerup', onPointerUp);
    studioEnv.dispose();
    floorGridTex.dispose();
    floorGridGeo.dispose();
    floorGridMat.dispose();
    aoTex.dispose();
    aoGeo.dispose();
    aoMat.dispose();
    shadowPlaneGeo.dispose();
    shadowPlaneMat.dispose();
    baseGeo.dispose();
    baseMat.dispose();
    topPlateGeo.dispose();
    topPlateMat.dispose();
    tileGeo.dispose();
    hitGeo.dispose();
    hitMat.dispose();
    highlightGeo.dispose();
    slots.forEach((s) => {
      s.mesh.material.dispose();
      s.socketHighlight.material.dispose();
    });
    renderer.dispose();
  };
}
