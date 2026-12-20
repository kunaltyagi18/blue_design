import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { alcove, hearth, mountainPrint, marble, rugWeave, skyline } from "./room-finishes";

type Position = [number, number, number];

const material = (color: string, roughness = .82) => new THREE.MeshStandardMaterial({ color, roughness });
const smooth = (value: number) => value * value * (3 - 2 * value);
const clamp = (value: number) => THREE.MathUtils.clamp(value, 0, 1);

function woodTexture() {
  const surface = document.createElement("canvas");
  surface.width = surface.height = 256;
  const context = surface.getContext("2d")!;
  context.fillStyle = "#a6744c";
  context.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 188; i++) {
    const x = i * 67 % 256;
    context.strokeStyle = i % 3 ? "#35201230" : "#ffe0b324";
    context.lineWidth = i % 5 === 0 ? 2 : 1;
    context.beginPath();
    context.moveTo(x, 0);
    context.bezierCurveTo(x + 5, 78, x - 5, 170, x + 2, 256);
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(surface);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function fabricTexture() {
  const surface = document.createElement("canvas");
  surface.width = surface.height = 96;
  const context = surface.getContext("2d")!;
  context.fillStyle = "#888";
  context.fillRect(0, 0, 96, 96);
  for (let i = 0; i < 96; i += 2) {
    context.fillStyle = i % 4 ? "#aaa" : "#666";
    context.fillRect(i, 0, 1, 96);
    context.fillStyle = i % 4 ? "#777" : "#999";
    context.fillRect(0, i, 96, 1);
  }
  return new THREE.CanvasTexture(surface);
}

function floorShadowTexture() {
  const surface = document.createElement("canvas");
  surface.width = surface.height = 128;
  const context = surface.getContext("2d")!;
  const shadow = context.createRadialGradient(64, 64, 24, 64, 64, 64);
  shadow.addColorStop(0, "#02050cb3");
  shadow.addColorStop(1, "#02050c00");
  context.fillStyle = shadow;
  context.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(surface);
}

export function createRoomScene(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL2 is unavailable");
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, .05, 40);
  scene.add(new THREE.HemisphereLight(0xe6efff, 0xbaa395, 1.48));
  const key = new THREE.DirectionalLight(0xffedd9, 2.1);
  key.position.set(-6, 6, 2.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -5.6;
  key.shadow.camera.right = key.shadow.camera.top = 5.6;
  key.shadow.camera.far = 18;
  key.shadow.normalBias = .025;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffdebf, .56);
  rim.position.set(-4, 3, -5);
  scene.add(rim);

  const woodMap = woodTexture();
  const fabricMap = fabricTexture();
  const floorShadowMap = floorShadowTexture();
  const fireMap = hearth();
  const paintingMap = mountainPrint();
  const stoneMap = marble();
  const rugMap = rugWeave();
  const skyMap = skyline();
  const lightMap = alcove();
  const stone = new THREE.MeshStandardMaterial({ map: stoneMap, roughness: .36 });
  const silk = new THREE.MeshStandardMaterial({ color: "#cdbfae", bumpMap: fabricMap, bumpScale: .015 });
  const slats = material("#724533");
  const backlight = new THREE.MeshBasicMaterial({ map: lightMap });
  const walnut = new THREE.MeshStandardMaterial({ color: "#946e5b", map: woodMap, roughness: .63 });
  const woodEdge = material("#5d3827");
  const warmWhite = material("#e8dfd0");
  const plaster = material("#eee4d7");
  const ceiling = new THREE.MeshStandardMaterial({ color: "#faf6ef", emissive: "#695b51" });
  const limestone = material("#b9a797");
  const alabaster = material("#ddd0bd", .51);
  const dark = material("#22242a", .55);
  const brass = new THREE.MeshStandardMaterial({ color: "#dcb17a", roughness: .3, metalness: .36 });
  const navy = new THREE.MeshStandardMaterial({ color: "#173453", bumpMap: fabricMap, bumpScale: .018, roughness: .95 });
  const ivory = new THREE.MeshStandardMaterial({ color: "#ddcbb7", bumpMap: fabricMap, bumpScale: .027, roughness: .98 });
  const cushion = material("#ba7d48");
  const olive = material("#78826e");
  const foliage = material("#52664c");
  const rugColor = new THREE.MeshStandardMaterial({ map: rugMap, bumpMap: fabricMap, bumpScale: .045, roughness: 1 });
  const glow = new THREE.MeshStandardMaterial({ color: "#f0d6a9", emissive: "#ffb451", emissiveIntensity: 0, roughness: .45 });
  const ground = new THREE.MeshBasicMaterial({ map: floorShadowMap, opacity: .66, transparent: true, depthWrite: false });

  function mesh(parent: THREE.Object3D, geometry: THREE.BufferGeometry, finish: THREE.Material, [x, y, z]: Position) {
    const part = new THREE.Mesh(geometry, finish);
    part.position.set(x, y, z);
    part.castShadow = part.receiveShadow = true;
    parent.add(part);
    return part;
  }

  function box(parent: THREE.Object3D, [width, height, depth]: Position, finish: THREE.Material, position: Position, radius = 0) {
    const geometry = radius
      ? new RoundedBoxGeometry(width, height, depth, 2, radius)
      : new THREE.BoxGeometry(width, height, depth);
    return mesh(parent, geometry, finish, position);
  }

  function cylinder(parent: THREE.Object3D, top: number, bottom: number, height: number, finish: THREE.Material, position: Position) {
    return mesh(parent, new THREE.CylinderGeometry(top, bottom, height, 24), finish, position);
  }

  function ellipsoid(parent: THREE.Object3D, size: Position, finish: THREE.Material, position: Position) {
    const shape = mesh(parent, new THREE.SphereGeometry(1, 16, 10), finish, position);
    shape.scale.set(...size);
    return shape;
  }

  function group(x = 0, z = 0, yaw = 0) {
    const part = new THREE.Group();
    part.position.set(x, 0, z);
    part.rotation.y = yaw;
    scene.add(part);
    return part;
  }


  // The camera stays inside the envelope, from a high corner to seated eye level.
  const shell = group();
  function wall(size: Position, position: Position, finish = plaster) {
    const part = box(shell, size, finish, position);
    part.castShadow = false;
  }
  wall([9.5, .15, 14], [0, -.085, 3.8], limestone);
  wall([9.5, .15, 14], [0, 3.98, 3.8], ceiling);
  wall([9.5, 4, .1], [0, 1.95, -3.2]);
  wall([.1, 4, 14], [4.7, 1.95, 3.8]);
  wall([.1, 4, 8], [-4.7, 1.95, 6.5]);
  const view = mesh(shell, new THREE.PlaneGeometry(6.1, 3.96),
    new THREE.MeshBasicMaterial({ map: skyMap, toneMapped: false }), [-4.68, 1.95, -.25]);
  view.rotation.y = Math.PI / 2;
  view.castShadow = view.receiveShadow = false;
  for (let i = 0; i <= 5; i++) {
    box(shell, [.105, 3.96, .056], dark, [-4.59, 1.95, -3.11 + i * 1.12]).castShadow = false;
  }
  box(shell, [.1, .049, 5.6], dark, [-4.59, 3.21, -.31]).castShadow = false;

  const finishes = group();
  const tile = new THREE.MeshStandardMaterial({ map: stoneMap, color: "#cbbba9", roughness: .48 });
  const floor = new THREE.InstancedMesh(new THREE.BoxGeometry(1.544, .025, 1.543), tile, 54);
  for (let i = 0; i < 54; i++) {
    const matrix = new THREE.Matrix4().makeRotationY(i % 4 * Math.PI / 2);
    floor.setMatrixAt(i, matrix.setPosition((i % 6 - 2.5) * 1.55, .003, -2.375 + Math.floor(i / 6) * 1.55));
  }
  floor.receiveShadow = true;
  finishes.add(floor);

  // Recessed ceiling and window drapes.
  for (const x of [-4.17, 4.17]) {
    box(finishes, [1, .23, 13.9], warmWhite, [x, 3.78, 3.8]).castShadow = false;
    box(finishes, [.045, .036, 13.9], glow, [Math.sign(x) * 3.66, 3.7, 3.8]).castShadow = false;
  }
  box(finishes, [7.35, .23, .88], warmWhite, [0, 3.78, -2.71]).castShadow = false;
  box(finishes, [7.35, .036, .032], glow, [0, 3.7, -2.26]).castShadow = false;
  for (const start of [-3.08, 1.91]) {
    const curtain = new THREE.PlaneGeometry(1.12, 3.7, 80, 8);
    const vertices = curtain.attributes.position;
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i), y = vertices.getY(i);
      vertices.setXYZ(i, x * (1 - y * .064), y, .067 * Math.sin(x * 39 + y * .17));
    }
    curtain.computeVertexNormals();
    const drape = mesh(finishes, curtain, silk, [-4.31, 1.875, start + .46]);
    drape.rotation.y = Math.PI / 2;
    drape.castShadow = false;
  }

  const feature = group();
  const coal = material("#151416");
  box(feature, [9.32, 3.66, .13], walnut, [0, 1.84, -3.08]);
  box(feature, [4.22, 3.65, .27], stone, [0, 1.84, -2.86]);
  // Floating hearth with a linear flame bed.
  box(feature, [4.57, .25, .64], dark, [0, .19, -2.65], .026);
  box(feature, [3.4, .49, .076], coal, [0, .57, -2.695]);
  const fire = new THREE.MeshBasicMaterial({ map: fireMap, toneMapped: false });
  const flames = mesh(feature, new THREE.PlaneGeometry(3.31, .454), fire, [0, .57, -2.653]);
  flames.castShadow = false;

  box(feature, [2.69, 1.88, .067], brass, [0, 2.15, -2.68], .014).castShadow = false;
  const art = mesh(feature, new THREE.PlaneGeometry(2.61, 1.8),
    new THREE.MeshBasicMaterial({ map: paintingMap, toneMapped: false }), [0, 2.15, -2.643]);
  art.castShadow = false;

  function vase(parent: THREE.Group, x: number, y: number, z: number, size: number, finish: THREE.Material) {
    ellipsoid(parent, [size * .49, size * .53, size * .49], finish, [x, y + size * .46, z]);
    cylinder(parent, size * .19, size * .23, size * .32, finish, [x, y + size, z]);
  }

  for (const side of [-1, 1]) {
    const x = 3.08 * side;
    box(feature, [.036, 3.62, .042], glow, [2.144 * side, 1.84, -2.81]);
    for (let i = 0; i < 10; i++) {
      box(feature, [.051, 3.65, .15], slats, [(3.78 + i * .09) * side, 1.84, -2.924]);
    }
    for (const edge of [-.637, .637]) {
      box(feature, [.085, 3.66, .56], walnut, [x + edge, 1.84, -2.75]);
    }
    box(feature, [1.29, .67, .54], woodEdge, [x, .36, -2.75]);
    for (let i = 0; i < 4; i++) {
      const y = .72 + i * .735;
      box(feature, [1.21, .055, .54], walnut, [x, y, -2.74]);
      box(feature, [1.2, .69, .035], backlight, [x, y + .37, -2.98]).castShadow = false;
      box(feature, [1.15, .018, .06], glow, [x, y + .696, -2.59]);
      if ((i + side) % 2) {
        vase(feature, x + .16 * side, y + .03, -2.72, .364, i === 0 ? dark : ivory);
        vase(feature, x - .19 * side, y + .03, -2.66, .219, brass);
      } else {
        for (let j = 0; j < 5; j++) {
          const height = .28 + .19 * Math.abs(Math.sin(i + j));
          box(feature, [.078, height, .23], [dark, warmWhite, woodEdge][j % 3],
            [x + side * (.44 - j * .089), y + .03 + height / 2, -2.65]);
        }
        box(feature, [.41, .07, .31], ivory, [x - .22 * side, y + .068, -2.68]);
        ellipsoid(feature, [.124, .124, .124], brass, [x - .22 * side, y + .225, -2.68]);
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    box(feature, [.06, 3.65, 1.21], i % 2 ? alabaster : warmWhite, [4.599, 1.84, -2.5 + i * 1.23]);
    box(feature, [.074, 3.65, .023], brass, [4.59, 1.84, -3.119 + i * 1.23]);
  }

  function shadow(parent: THREE.Group, x: number, z: number, width: number, depth: number, y = .072) {
    const contact = mesh(parent, new THREE.PlaneGeometry(width, depth), ground, [x, y, z]);
    contact.rotation.x = -Math.PI / 2;
    contact.castShadow = contact.receiveShadow = false;
  }

  const rug = group(0, .51);
  box(rug, [6.44, .048, 4.32], rugColor, [0, .043, 0], .02);
  function pillow(parent: THREE.Group, size: Position, finish: THREE.Material, position: Position) {
    const puff = mesh(parent, new THREE.SphereGeometry(1, 32, 20), finish, position);
    const vertices = puff.geometry.attributes.position;
    const soften = (n: number) => Math.sign(n) * Math.sqrt(Math.abs(n));
    for (let i = 0; i < vertices.count; i++) {
      const x = soften(vertices.getX(i)), y = soften(vertices.getY(i)), z = soften(vertices.getZ(i));
      vertices.setXYZ(i, x * (1 + y * y * .18), y * (1 + x * x * .18), z);
    }
    puff.geometry.computeVertexNormals();
    puff.scale.set(size[0] / 2, size[1] / 2, size[2] / 2);
    return puff;
  }
  const sofa = group(-2.48, .29, Math.PI / 2);
  for (let i = 0; i < 4; i++) {
    const x = 1.455 - .97 * i;
    const depth = i === 0 ? 2.13 : 1.15;
    const center = depth / 2 - .6;
    shadow(sofa, x, center, 1.87, depth * 1.65);
    box(sofa, [.957, .15, depth - .1], walnut, [x, .172, center], .05);
    box(sofa, [.966, .25, depth], navy, [x, .306, center], .087);
    box(sofa, [.962, .224, depth - .22], navy, [x, .478, center + .112], .107);
    box(sofa, [.964, .69, .336], navy, [x, .679, -.464], .134);
    box(sofa, [.951, .593, .258], navy, [x, .798, -.263], .123).rotation.x = -.19;
  }
  for (const x of [-2.025, 2.025]) box(sofa, [.25, .6, 1.18], navy, [x, .537, -.025], .113);
  for (const [x, finish, angle] of [[-1.56, ivory, -.23], [-1.14, cushion, .22], [.76, ivory, -.27], [1.36, cushion, .36]] as const) {
    pillow(sofa, [.503, .509, .304], finish, [x, .847, .053]).rotation.set(-.31, angle * .74, angle);
  }

  const table = group(-.26, .58, -.22);
  shadow(table, 0, 0, 2.44, 2.23);
  cylinder(table, .53, .56, .354, walnut, [0, .258, 0]);
  cylinder(table, .557, .557, .031, brass, [0, .12, 0]);
  cylinder(table, .819, .819, .093, stone, [0, .475, 0]);
  cylinder(table, .791, .791, .023, brass, [0, .424, 0]);
  box(table, [.44, .04, .32], dark, [-.24, .547, .18], .009);
  box(table, [.414, .03, .3], ivory, [-.244, .584, .174], .007).rotation.y = .17;
  vase(table, .192, .52, -.12, .265, dark);
  for (let i = 0; i < 9; i++) {
    const angle = i * 2.4;
    const branch = cylinder(table, .005, .007, .37, woodEdge, [.192 + .091 * Math.cos(angle), .954, -.12 + .091 * Math.sin(angle)]);
    branch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(.19 * Math.cos(angle), .32, .19 * Math.sin(angle)).normalize());
    ellipsoid(table, [.117, .043, .055], i % 2 ? olive : foliage, [.192 + .2 * Math.cos(angle), 1.124, -.12 + .2 * Math.sin(angle)]).rotation.set(.3, -angle, .58);
  }
  shadow(table, .916, .395, 1.36, 1.36);
  cylinder(table, .264, .394, .247, brass, [.916, .218, .395]);
  cylinder(table, .472, .472, .058, dark, [.916, .36, .395]);
  cylinder(table, .11, .072, .11, brass, [.96, .439, .409]);

  function loungeChair(x: number, z: number, yaw: number) {
    const seat = group(x, z, yaw);
    shadow(seat, 0, 0, 2, 2);
    cylinder(seat, .466, .455, .13, brass, [0, .146, 0]);
    cylinder(seat, .632, .58, .291, ivory, [0, .335, 0]);
    cylinder(seat, .534, .54, .151, ivory, [0, .523, .066]);
    // Curved upholstered back, open at the front.
    const contour = new THREE.Shape();
    contour.absarc(0, 0, .66, -.29, Math.PI + .29, false);
    contour.absarc(0, 0, .487, Math.PI + .29, -.29, true);
    contour.closePath();
    const wrap = mesh(seat, new THREE.ExtrudeGeometry(contour, {
      depth: .51, bevelSize: .036, bevelThickness: .057, bevelSegments: 4, curveSegments: 44,
    }), ivory, [0, .453, 0]);
    wrap.rotation.x = -Math.PI / 2;
    pillow(seat, [.649, .38, .27], cushion, [0, .775, -.24]).rotation.x = -.21;
    return seat;
  }
  const chair = loungeChair(2.04, -.585, -.86);
  const secondChair = loungeChair(2.24, 1.27, -1.96);

  const details = group();
  const lamp = group(3.03, .36);
  cylinder(lamp, .21, .236, .083, dark, [0, .101, 0]);
  cylinder(lamp, .024, .024, 1.66, brass, [0, .925, 0]);
  cylinder(lamp, .313, .367, .435, glow, [0, 1.797, 0]);
  const lampLight = new THREE.PointLight(0xffb972, 0, 4, 2);
  lampLight.position.set(3.03, 1.52, .36);
  details.add(lampLight);

  const plant = new THREE.Group();
  plant.position.set(-3.66, 0, -1.98);
  details.add(plant);
  cylinder(plant, .349, .265, .544, limestone, [0, .291, 0]);
  cylinder(plant, .31, .31, .012, woodEdge, [0, .564, 0]);
  shadow(plant, 0, 0, 1.43, 1.43, .019);
  for (let i = 0; i < 25; i++) {
    const angle = i * 2.4;
    const height = .58 + i % 7 * .195;
    const spread = .18 + .38 * (1 - height / 2);
    const x = Math.cos(angle) * spread, z = Math.sin(angle) * spread;
    const stem = cylinder(plant, .009, .018, Math.hypot(x, height, z), foliage, [x / 2, .55 + height / 2, z / 2]);
    stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(x, height, z).normalize());
    const leaf = ellipsoid(plant, [.354, .036, .137], i % 2 ? olive : foliage, [x, .566 + height, z]);
    leaf.rotation.set(.24, -angle, height * .48);
  }

  const chandelier = group(-.04, .21);
  const champagne = new THREE.MeshStandardMaterial({ color: "#d2a568", metalness: .44, roughness: .23 });
  cylinder(chandelier, .214, .195, .056, champagne, [0, 3.873, 0]);
  for (let i = 0; i < 4; i++) {
    const angle = (i + .5) * Math.PI / 2;
    const top = new THREE.Vector3(.15 * Math.cos(angle), 3.85, .15 * Math.sin(angle));
    const end = new THREE.Vector3(1.06 * Math.cos(angle), 3.48, .53 * Math.sin(angle));
    const wire = cylinder(chandelier, .007, .007, top.distanceTo(end), champagne, [0, 0, 0]);
    wire.position.lerpVectors(top, end, .5);
    wire.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.sub(end).normalize());
  }

  // Faceted glass with view-dependent highlights, without a transmission pass on mobile.
  const crystal = new THREE.ShaderMaterial({
    uniforms: { lightLevel: { value: 0 } },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec2 vUv;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vView = -view.xyz;
        vNormal = normalMatrix * normal;
        vUv = uv;
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec2 vUv;
      uniform float lightLevel;
      void main() {
        vec3 ray = reflect(-normalize(vView), normalize(vNormal));
        float facets = 0.5 + 0.5 * cos(12.0 * ray.x + 6.0 * ray.z + 2.0 * vUv.y);
        float sparkle = pow(facets, 9.0);
        float edge = pow(abs(2.0 * fract(vUv.x * 6.0) - 1.0), 6.0);
        vec3 tint = mix(vec3(0.17, 0.13, 0.09), vec3(0.98, 0.92, 0.80), facets);
        tint += (sparkle + edge * 0.35) * vec3(1.5, 1.45, 1.37);
        tint += lightLevel * vec3(1.0, 0.65, 0.28) * (0.11 + 1.3 * facets + 1.9 * sparkle);
        gl_FragColor = vec4(tint, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const prism = new THREE.CylinderGeometry(.048, .048, 1, 6, 1, true).toNonIndexed();
  prism.computeVertexNormals();
  const tip = new THREE.CylinderGeometry(.048, .004, .058, 6, 1, true).toNonIndexed();
  tip.computeVertexNormals();
  for (const [width, depth, y, count, drop] of [
    [1.1, .55, 3.48, 56, .245],
    [.79, .39, 3.255, 40, .227],
    [.48, .234, 3.055, 24, .21],
  ]) {
    const rim = cylinder(chandelier, width, width, .051, champagne, [0, y, 0]);
    rim.scale.z = depth / width;
    const inset = cylinder(chandelier, width - .056, width - .056, .036, glow, [0, y - .044, 0]);
    inset.scale.z = (depth - .056) / (width - .056);
    inset.castShadow = false;
    for (let i = 0; i < count; i++) {
      const angle = 2 * Math.PI * i / count;
      const x = width * Math.cos(angle), z = depth * Math.sin(angle);
      const length = drop + .026 * Math.cos(8 * angle) + (i % 2) * .029;
      const cut = angle + .19 * Math.sin(i * 7);
      const pendant = mesh(chandelier, prism.clone(), crystal, [x, y - .024 - length / 2, z]);
      pendant.rotation.y = cut;
      pendant.scale.y = length;
      const point = mesh(chandelier, tip.clone(), crystal, [x, y - .053 - length, z]);
      point.rotation.y = cut;
      pendant.castShadow = point.castShadow = false;
    }
  }
  prism.dispose();
  tip.dispose();
  const ambient = new THREE.PointLight(0xffc181, 0, 7, 2);
  ambient.position.set(0, 2.89, .25);
  scene.add(ambient);

  const arrivals = [
    { part: finishes, at: .07, span: .12, lift: .06 },
    { part: feature, at: .19, span: .15, lift: .22 },
    { part: rug, at: .32, span: .10, lift: .19 },
    { part: sofa, at: .42, span: .12, lift: .83 },
    { part: table, at: .53, span: .10, lift: .64 },
    { part: chair, at: .62, span: .09, lift: .82 },
    { part: secondChair, at: .69, span: .09, lift: .82 },
    { part: lamp, at: .76, span: .09, lift: .55 },
    { part: details, at: .79, span: .09, lift: .55 },
    { part: chandelier, at: .82, span: .09, lift: .25 },
  ];

  // Batch repeated pieces per moving group so the shelves, flames and plant
  // travel as units without issuing a draw call for every small detail.
  for (const parent of [shell, ...arrivals.map(({ part }) => part)]) {
    const batches = new Map<THREE.Material, THREE.Mesh[]>();
    parent.traverse(part => {
      if (!(part instanceof THREE.Mesh) || part instanceof THREE.InstancedMesh) return;
      const batch = batches.get(part.material) ?? [];
      batch.push(part);
      batches.set(part.material, batch);
    });
    parent.updateMatrixWorld(true);
    const inverse = parent.matrixWorld.clone().invert();
    for (const [finish, parts] of batches) {
      if (parts.length < 2) continue;
      const shapes = parts.map(part => {
        const geometry = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry;
        geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, part.matrixWorld));
        part.removeFromParent();
        part.geometry.dispose();
        return geometry;
      });
      const merged = mesh(parent, mergeGeometries(shapes), finish, [0, 0, 0]);
      merged.castShadow = parts.every(part => part.castShadow);
      merged.receiveShadow = parts.every(part => part.receiveShadow);
      shapes.forEach(shape => shape.dispose());
    }
  }

  function render(progress: number) {
    const t = smooth(progress);
    const orbit = THREE.MathUtils.lerp(.89, .14, t);
    const radius = THREE.MathUtils.lerp(5.38, 5.89, t) + Math.max(0, 1.5 - camera.aspect) * 2.52 * t;
    camera.position.set(Math.sin(orbit) * radius, THREE.MathUtils.lerp(3.26, 1.77, t), Math.cos(orbit) * radius);
    camera.lookAt(0, THREE.MathUtils.lerp(1.04, 1.43, t), -.31);
    for (const { part, at, span, lift } of arrivals) {
      const move = smooth(clamp((progress - at) / span));
      part.visible = move > 0;
      part.position.y = (1 - move) * lift;
      if (part === finishes || part === feature || part === chandelier) {
        part.scale.y = move;
        if (part === chandelier) part.position.y = 3.9 * (1 - move);
      } else {
        part.scale.setScalar(THREE.MathUtils.lerp(.08, 1, move));
      }
    }
    const lit = smooth(clamp((progress - .89) / .11));
    glow.emissiveIntensity = lit * 2.25;
    crystal.uniforms.lightLevel.value = lit;
    backlight.color.setScalar(.28 + lit * .9);
    fire.color.setScalar(lit);
    lampLight.intensity = lit * 5;
    ambient.intensity = lit * 7;
    renderer.render(scene, camera);
  }

  function resize(width: number, height: number) {
    camera.aspect = width / height;
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(.87 / camera.aspect)), 44, 67);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 600 ? 1.35 : 1.65));
    renderer.setSize(width, height, false);
    camera.updateProjectionMatrix();
  }

  return {
    render,
    resize,
    dispose() {
      const materials = new Set<THREE.Material>();
      scene.traverse(object => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        materials.add(object.material);
        if (object instanceof THREE.InstancedMesh) object.dispose();
      });
      // Some materials are shared across dozens of meshes.
      materials.forEach(finish => finish.dispose());
      for (const map of [woodMap, fireMap, paintingMap, stoneMap, skyMap, rugMap, lightMap]) map.dispose();
      fabricMap.dispose();
      floorShadowMap.dispose();
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}
