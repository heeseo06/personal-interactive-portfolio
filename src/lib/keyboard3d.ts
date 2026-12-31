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

  function addKey(key: Key, x: number, z: number) {
    const width = key.width - 0.035;
    const keycap = box(width, 0.62, 0.965, 0.09, cap, x, 0.55, z);
    // Narrow the top of the box to get a keycap shape.
    const points = keycap.geometry.attributes.position;
    for (let i = 0; i < points.count; i++) {
      const height = (points.getY(i) + 0.31) / 0.62;
      points.setX(i, points.getX(i) * (1 - (0.13 * height) / width));
      points.setZ(i, points.getZ(i) * (1 - 0.12 * height));
    }
    keycap.geometry.computeVertexNormals();
    keycap.castShadow = true;
    keycap.name = key.code;
    scene.add(keycap, box(Math.min(width, 0.66), 0.22, 0.66, 0.04, housing, x, 0.22, z), box(0.24, 0.16, 0.24, 0.03, stem, x, 0.3, z));
    if (key.label) {
      const text = legend(key.label, width - 0.14);
      text.position.set(x, 0.866, z);
      scene.add(text);
    }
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
}
