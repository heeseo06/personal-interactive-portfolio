import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rows, type Key } from './keyboard';

const material = (settings: T.MeshPhysicalMaterialParameters) => new T.MeshPhysicalMaterial(settings);

function box(w: number, h: number, d: number, radius: number, mat: T.Material, x: number, y: number, z: number) {
  const mesh = new T.Mesh(new RoundedBoxGeometry(w, h, d, 4, radius), mat);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  return mesh;
}

// A soft fade used for the light inside a keycap and the spill around it.
function glow(inner: string, outer: string, start: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const pen = canvas.getContext('2d')!;
  const fade = pen.createRadialGradient(64, 64, start, 64, 64, 64);
  fade.addColorStop(0, inner);
  fade.addColorStop(1, outer);
  pen.fillStyle = fade;
  pen.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(canvas);
}

// The printed text on top of a keycap.
function legend(label: string, width: number) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(160 * width);
  canvas.height = 122;
  const pen = canvas.getContext('2d')!;
  pen.fillStyle = '#22384a';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  const lines = label.split('\n');
  pen.font = `600 ${lines[0].length > 2 ? 34 : 48}px sans-serif`;
  lines.forEach((line, i) => pen.fillText(line, canvas.width / 2, lines.length > 1 ? 37 + i * 48 : 61));
  const map = new T.CanvasTexture(canvas);
  map.anisotropy = 8;
  map.colorSpace = T.SRGBColorSpace;
  const mesh = new T.Mesh(new T.PlaneGeometry(width, 0.76), new T.MeshBasicMaterial({ map, transparent: true }));
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

export function renderKeyboard(container: HTMLElement) {
  // Throws if the browser cannot draw 3D graphics.
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = T.NeutralToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.append(renderer.domElement);

  const scene = new T.Scene();
  scene.background = new T.Color('#8b99a8');
  scene.environment = new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const sun = new T.DirectionalLight('#ffffff', 1.3);
  sun.position.set(-6, 12, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 8, bottom: -8 });
  scene.add(sun);

  const clear = material({ color: '#e4f5ff', transparent: true, opacity: 0.34, roughness: 0.04, clearcoat: 1, depthWrite: false });
  const metal = material({ color: '#b9c9d6', metalness: 0.85, roughness: 0.28 });
  const plate = material({ color: '#c3cdd6', metalness: 0.3, roughness: 0.45 });
  const cap = material({ color: '#eef2f5', roughness: 0.38, transmission: 0.62, thickness: 0.35, ior: 1.3, emissive: '#ffffff', emissiveIntensity: 0.04 });
  const stem = material({ color: '#f4f7f9', roughness: 0.3 });
  const housing = material({ color: '#dfe8ee', transparent: true, opacity: 0.6, roughness: 0.15 });

  scene.add(
    box(17.2, 1.45, 7.3, 0.55, clear, 0, -0.35, 0),
    box(17.25, 0.3, 7.35, 0.14, metal, 0, -1.1, 0),
    box(16.3, 0.15, 6.4, 0.05, plate, 0, 0.05, 0),
  );

  const inside = glow('#ffffff', '#777777', 4);
  const spill = glow('rgba(93,154,197,1)', 'rgba(93,154,197,0)', 34);
  const unlit = { color: cap.color.clone(), glow: cap.emissive.clone() };
  const lit = { color: new T.Color('#1d3345'), glow: new T.Color('#5d9ac5') };
  type Moving = { keycap: T.Mesh; skin: T.MeshPhysicalMaterial; text?: T.Mesh; halo: T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial>; level: number; down: boolean };
  const moving = new Map<string, Moving>();

  function addKey(key: Key, x: number, z: number) {
    const width = key.width - 0.035;
    // Each key has its own material, so it can light up by itself.
    const skin = cap.clone();
    skin.emissiveMap = inside;
    const keycap = box(width, 0.62, 0.965, 0.09, skin, x, 0.55, z);
    // Narrow the top of the box to get a keycap shape.
    const points = keycap.geometry.attributes.position;
    for (let i = 0; i < points.count; i++) {
      const height = (points.getY(i) + 0.31) / 0.62;
      points.setX(i, points.getX(i) * (1 - (0.13 * height) / width));
      points.setZ(i, points.getZ(i) * (1 - 0.12 * height));
    }
    keycap.geometry.computeVertexNormals();
    keycap.castShadow = true;
    scene.add(keycap, box(Math.min(width, 0.66), 0.22, 0.66, 0.04, housing, x, 0.22, z), box(0.24, 0.16, 0.24, 0.03, stem, x, 0.3, z));
    const text = key.label ? legend(key.label, width - 0.14) : undefined;
    if (text) {
      text.position.set(x, 0.866, z);
      scene.add(text);
    }
    const halo = new T.Mesh(new T.PlaneGeometry(width + 1.8, 2.7), new T.MeshBasicMaterial({ map: spill, transparent: true, depthWrite: false, toneMapped: false }));
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(x, 0.16, z);
    halo.visible = false;
    scene.add(halo);
    moving.set(key.code, { keycap, skin, text, halo, level: 0, down: false });
  }

  rows.forEach((row, j) => {
    let left = -8;
    for (const key of row) {
      addKey(key, left + key.width / 2, j - 2.5);
      left += key.width;
    }
  });

  const floor = new T.Mesh(new T.PlaneGeometry(60, 40), new T.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.26;
  floor.receiveShadow = true;
  scene.add(floor);

  // Straight in front and above, like a keyboard on a desk.
  const camera = new T.PerspectiveCamera(30, 2, 0.1, 100);
  camera.position.set(0, 15.5, 12);
  camera.lookAt(0, -0.4, 0.35);

  const draw = () => {
    const width = container.clientWidth;
    if (!width) return;
    renderer.setSize(width, width / 2, false);
    renderer.render(scene, camera);
  };
  new ResizeObserver(draw).observe(container);

  // level runs from 0 (up and unlit) to 1 (fully pressed).
  function show({ keycap, skin, text, halo, level }: Moving) {
    keycap.position.y = 0.55 - 0.17 * level;
    if (text) text.position.y = 0.866 - 0.17 * level;
    skin.color.lerpColors(unlit.color, lit.color, level);
    skin.emissive.lerpColors(unlit.glow, lit.glow, level);
    skin.emissiveIntensity = 0.04 + 1.31 * level;
    halo.material.opacity = level;
    halo.visible = level > 0;
  }

  // Released keys rise and fade. Frames are drawn only while something changes.
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;
  let last = 0;

  function animate(now: number) {
    const step = calm ? 1 : Math.max(now - last, 0) / 250;
    last = now;
    let fading = false;
    for (const key of moving.values()) {
      if (key.down || key.level === 0) continue;
      key.level = Math.max(key.level - step, 0);
      show(key);
      if (key.level) fading = true;
    }
    draw();
    frame = fading ? requestAnimationFrame(animate) : 0;
  }

  return function setPressed(code: string, down: boolean) {
    const key = moving.get(code);
    if (!key) return;
    key.down = down;
    // Light up at once, so even a very quick tap can be seen.
    if (down) {
      key.level = 1;
      show(key);
    }
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  };
}
