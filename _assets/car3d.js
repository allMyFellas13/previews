// Общий 3D-модуль калькулятора детейлинга (один файл на все демо: out/_assets/car3d.js).
// Страница подключает его лениво: import('../_assets/car3d.js').then(m => m.init(el)).
// Связь со страницей — только через чекбоксы .opt input[data-zones]: отметили услугу → её детали
// загораются; нажали на деталь машины → отмечается услуга, сумма пересчитывается (событие change).
//
// Модель готовит cis/tools/car-prep.mjs: у каждой вершины есть номер детали (_panel),
// поэтому подсветка ложится ровно по панели — капот, дверь, бампер, а не «пятном».
// Ключи зон для лидов (calc.groups[].items[].zones) — ниже в NAMES, плюс группы из GROUPS.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const NAMES = {
  bumper_f: "Передний бампер", hood: "Капот", fenders_f: "Передние крылья", mirrors: "Зеркала",
  headlights: "Фары", pillars: "Стойки", doors: "Двери", handles: "Зоны под ручками", sills: "Пороги",
  roof: "Крыша", fenders_r: "Задние крылья", trunk: "Багажник", bumper_r: "Задний бампер",
  windshield: "Лобовое стекло", glass_side_f: "Передние боковые стёкла", glass_rear: "Задние стёкла",
  wheels: "Диски", interior: "Салон", steering: "Руль", taillights: "Задние фонари",
};
// Группы, которыми удобно описывать услуги в лиде
const GROUPS = {
  body: ["bumper_f", "hood", "fenders_f", "mirrors", "pillars", "doors", "handles", "sills", "roof", "fenders_r", "trunk", "bumper_r"],
  risk: ["bumper_f", "hood", "fenders_f", "mirrors", "headlights", "pillars", "handles"],
  glass_all: ["glass_side_f", "glass_rear"],
  seats: ["interior"],
};
// С какой стороны показать деталь (поворот машины). 0 — перед 3/4, к водителю.
const FRONT = 0, SIDE = 1.0, REAR = Math.PI * 0.8, TOP = 0.6;
const VIEW = {
  bumper_f: FRONT, hood: FRONT, fenders_f: FRONT, mirrors: FRONT, headlights: FRONT, windshield: FRONT, pillars: FRONT,
  doors: SIDE, handles: SIDE, sills: SIDE, glass_side_f: SIDE, wheels: SIDE, interior: TOP, steering: TOP, roof: TOP,
  fenders_r: REAR, trunk: REAR, bumper_r: REAR, glass_rear: REAR, taillights: REAR,
};
const RED = new THREE.Color(0xc4101c);
const NP = 32; // максимум зон в модели

// Студия для отражений: чёрная комната + софтбоксы (как на рекламных съёмках авто).
function studio() {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x050506);
  const box = (w, h, x, y, z, rx, ry, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0); s.add(m);
  };
  box(7, 2.6, 0, 6, 0, Math.PI / 2, 0, 9);           // большой софтбокс сверху
  box(0.7, 5, -7, 2.5, 0, 0, Math.PI / 2, 6);        // боковые полосы
  box(0.7, 5, 7, 2.5, 0, 0, -Math.PI / 2, 6);
  box(5, 1.4, 0, 2.2, -8, 0, 0, 4);                  // спереди и сзади
  box(5, 1.4, 0, 2.2, 8, 0, Math.PI, 3);
  box(30, 30, 0, -0.01, 0, -Math.PI / 2, 0, 0.06);     // пол
  return s;
}

export function init(el) {
  const canvas = document.createElement("canvas");
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" }); }
  catch (e) { el.remove(); return; }
  el.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(studio(), 0.02).texture; // тёмная фотостудия с софтбоксами
  scene.add(new THREE.HemisphereLight(0xffffff, 0x222222, 0.6));
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const car = new THREE.Group();
  scene.add(car);
  el._c3 = { scene, camera, renderer, car }; // для отладки
  const debug = /[?&]c3debug/.test(location.search);

  // мягкая тень под машиной
  const sc = document.createElement("canvas"); sc.width = sc.height = 128;
  const g = sc.getContext("2d"), gr = g.createRadialGradient(64, 64, 6, 64, 64, 64);
  gr.addColorStop(0, "rgba(0,0,0,.8)"); gr.addColorStop(0.6, "rgba(0,0,0,.35)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.003;
  car.add(shadow);

  const on = new Array(NP).fill(0), target = new Array(NP).fill(0);
  const shared = { uOn: { value: on }, uRed: { value: RED }, uDebug: { value: debug ? 1 : 0 } };
  let panels = [""];

  function addPanels(mat, glass) {
    mat.customProgramCacheKey = () => "panel" + (glass ? "g" : "") + mat.type;
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, shared);
      sh.vertexShader = "attribute float _panel;\nvarying float vPanel;\n" +
        sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvPanel = _panel;");
      sh.fragmentShader = `#define NP ${NP}
varying float vPanel; uniform float uOn[NP]; uniform vec3 uRed; uniform float uDebug;
vec3 hue(float h){ return clamp(abs(mod(h*6.0+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }
` + sh.fragmentShader
        .replace("#include <color_fragment>", `#include <color_fragment>
int pid = int(vPanel + 0.5);
float zm = pid > 0 && pid < NP ? uOn[pid] : 0.0;
diffuseColor.rgb = mix(diffuseColor.rgb, uRed, zm);
${glass ? "diffuseColor.a = mix(diffuseColor.a, 0.88, zm);" : ""}
if (uDebug > 0.5 && pid > 0) diffuseColor.rgb = hue(fract(float(pid) * 0.618)) * (mod(float(pid), 2.0) > 0.5 ? 1.0 : 0.55);`)
        .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= 1.0 - 0.85 * zm;\n#endif")
        .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.2, zm);")
        .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, 0.7, zm);");
    };
  }

  // ——— загрузка модели ———
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const url = new URL(el.dataset.model || "car/camry.glb", import.meta.url).href;
  const pickable = [];

  loader.load(url, (gltf) => {
    const ex = gltf.asset?.extras || {};
    panels = ex.panels || panels;
    const root = gltf.scene;
    root.traverse((o) => {
      if (!o.isMesh) return;
      let m = o.material;
      const mn = (m.name || "").toLowerCase();
      const glass = m.transparent;
      if (/paint/.test(mn)) {
        // «чёрная машина в студии», как на референсе: глубокий чёрный лак с бликами
        m = new THREE.MeshPhysicalMaterial({ name: m.name, color: 0x030304, metalness: 0.2, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02 });
      } else {
        m = m.clone();
        if (glass) { m.color?.setHex(0x16191e); m.opacity = Math.min(m.opacity ?? 1, 0.75); }
      }
      if (o.geometry.attributes._panel) { addPanels(m, glass); pickable.push(o); }
      o.material = m;
    });
    // масштаб ~4,7 м, центр, колёса на «полу», нос — к камере (-z)
    let box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    root.scale.multiplyScalar(4.7 / Math.max(size.x, size.z));
    if ((ex.front || "+z") === "+z") root.rotation.y = Math.PI;
    root.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(root);
    const c = box.getCenter(new THREE.Vector3());
    root.position.set(-c.x, -box.min.y, -c.z);
    car.add(root);
    const s2 = box.getSize(new THREE.Vector3());
    shadow.scale.set(s2.x * 1.35, s2.z * 1.15, 1);
    el.classList.add("ready");
    sync(false);
  }, undefined, () => el.remove());

  // ——— камера и размер ———
  function resize() {
    const w = el.clientWidth, h = el.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // машина ~4,7 м должна влезать по ширине кадра в любом ракурсе
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
    const d = Math.max(5.8, 2.3 / half);
    camera.position.set(-d * 0.62, d * 0.2, -d * 0.76);
    camera.lookAt(0, 0.62, 0);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(el);
  resize();

  // ——— связь со страницей ———
  const boxes = () => [...document.querySelectorAll(".opt input[data-zones]")];
  const zonesOf = (b) => b.dataset.zones.split(",").flatMap((k) => GROUPS[k] || [k]).filter((k) => NAMES[k]);
  let yaw = 0.5, yawTarget = 0.5, auto = true, prev = new Set();
  el._c3.setYaw = (a) => { yaw = yawTarget = a; auto = false; };

  function sync(focus = true) {
    target.fill(0);
    const now = new Set();
    boxes().forEach((b) => { if (b.checked) { zonesOf(b).forEach((k) => { const i = panels.indexOf(k); if (i > 0) target[i] = 1; }); now.add(b); } });
    if (focus) {
      const added = [...now].find((b) => !prev.has(b));
      if (added) { auto = false; yawTarget = nearest(VIEW[zonesOf(added)[0]] ?? yaw); }
    }
    prev = now;
  }
  const nearest = (a) => a + Math.round((yaw - a) / (Math.PI * 2)) * Math.PI * 2;
  document.addEventListener("change", (e) => { if (e.target.closest && e.target.closest(".opt")) sync(true); });

  // ——— вращение пальцем и нажатие на деталь ———
  canvas.style.touchAction = "pan-y";
  let down = null;
  canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now(), yaw }; auto = false; el.classList.add("touched"); });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    if (Math.abs(dx) > 4) yaw = yawTarget = down.yaw + dx * 0.011;
  });
  window.addEventListener("pointerup", (e) => {
    if (!down) return;
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8 && performance.now() - down.t < 500) pick(e);
    down = null;
  });

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickable, false).find((h) => h.face);
    if (!hit) return;
    const key = panels[Math.round(hit.object.geometry.attributes._panel.getX(hit.face.a))];
    if (!key || !NAMES[key]) return;
    // услуга с этой деталью: выбранная — снимаем, иначе берём самую «узкую»
    const cands = boxes().filter((b) => zonesOf(b).includes(key)).sort((a, b) => zonesOf(a).length - zonesOf(b).length);
    const pickBox = cands.find((b) => b.checked) || cands[0];
    if (!pickBox) { flash(key); toast(`${NAMES[key]}: этой услуги нет в прайсе — уточните у мастера`); return; }
    pickBox.checked = !pickBox.checked;
    pickBox.dispatchEvent(new Event("change", { bubbles: true }));
    toast(`${NAMES[key]} — ${pickBox.dataset.name}${pickBox.checked ? "" : " (убрано)"}`);
  }
  function flash(k) { const i = panels.indexOf(k); if (i > 0) on[i] = 0.6; }

  const tEl = el.querySelector(".c3-toast");
  let tTimer;
  function toast(s) { if (!tEl) return; tEl.textContent = s; tEl.classList.add("show"); clearTimeout(tTimer); tTimer = setTimeout(() => tEl.classList.remove("show"), 2600); }

  // ——— цикл отрисовки: только когда блок на экране ———
  let visible = true, last = performance.now();
  new IntersectionObserver((en) => (visible = en[0].isIntersecting)).observe(el);
  renderer.setAnimationLoop((t) => {
    const dt = Math.min((t - last) / 1000, 0.05); last = t;
    if (!visible) return;
    if (auto) yawTarget += dt * 0.22;
    yaw += (yawTarget - yaw) * Math.min(1, dt * 4.5);
    car.rotation.y = yaw;
    for (let i = 1; i < NP; i++) on[i] += (target[i] - on[i]) * Math.min(1, dt * 7);
    renderer.render(scene, camera);
  });
}
