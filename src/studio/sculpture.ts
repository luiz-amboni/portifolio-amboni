import {
  PCFSoftShadowMap,
  Scene,
  OrthographicCamera,
  Color,
  Float32BufferAttribute,
  Matrix4,
  InstancedMesh,
  MeshStandardMaterial,
  Vector3,
  Quaternion,
  WebGLRenderer,
  HemisphereLight,
  DirectionalLight,
  AmbientLight,
  SRGBColorSpace,
  MathUtils,
  Object3D,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Closed curves and moving local coordinate frames for the three editions of the sculpture.
const tau = Math.PI * 2;
const panels = 148;
const Z = new Vector3(0, 0, 1);
const curves = [
  (a: number) => new Vector3(1.18 * Math.cos(a), 1.08 * Math.sin(a), 0.53 * Math.sin(2 * a + 0.52)),
  (a: number) => new Vector3(1.22 * Math.cos(a), 0.73 * Math.sin(2 * a), 0.55 * Math.sin(a)),
  (a: number) =>
    new Vector3(
      0.52 * (Math.sin(a) + 2 * Math.sin(2 * a)),
      0.52 * (Math.cos(a) - 2 * Math.cos(2 * a)),
      -0.54 * Math.sin(3 * a),
    ),
];
function frame(k: number, i: number) {
  const p = i / panels,
    a = p * tau;
  const path = curves[k],
    pos = path(a);
  const t = path(a + 0.0001)
    .sub(path(a - 0.0001))
    .normalize();
  const x = new Vector3().crossVectors(t, Z).normalize();
  const y = new Vector3().crossVectors(t, x);
  const twist = [a * 1.5 + 0.3, a + 0.4, 2 * a + 0.2][k];
  const rotation = new Quaternion()
    .setFromRotationMatrix(new Matrix4().makeBasis(x, y, t))
    .multiply(new Quaternion().setFromAxisAngle(Z, twist));
  const w = [1.41, 1.1, 0.85][k],
    h = [0.62, 0.57, 0.46][k],
    d = [0.034, 0.041, 0.051][k];
  return { pos, rotation, size: new Vector3(w, h, d) };
}
const poses = curves.map((_, k) => Array.from({ length: panels }, (_, i) => frame(k, i)));

export function makeSculpture(canvas: HTMLCanvasElement, initial: number, paused: boolean) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(),
    camera = new OrthographicCamera(-2, 2, 2, -2, 0.01, 40);
  camera.position.z = 9;
  const rig = new Object3D();
  const material = new MeshStandardMaterial({ color: 0xffffff, metalness: 0.12, roughness: 0.37 });
  const geometry = new RoundedBoxGeometry(1, 0.51, 0.035, 3, 0.016);
  // Fade the material towards the core. The broad faces are shaded by the adjoining ribs.
  const v = geometry.getAttribute('position'),
    n = geometry.getAttribute('normal');
  const colors = [];
  for (let i = 0; i < v.count; i++) {
    const rim = Math.max(Math.abs(v.getX(i)) * 2, Math.abs(v.getY(i)) / 0.255);
    const face = 1 - Math.abs(n.getZ(i));
    const shade = 0.16 + 0.52 * Math.pow(rim, 5) + face * 0.63;
    colors.push(shade, shade * (0.73 + 0.32 * face), shade * (0.68 + 0.47 * face));
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  material.vertexColors = true;
  const mesh = new InstancedMesh(geometry, material, panels);
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const palette = [new Color('#ff4d12'), new Color('#5345ee'), new Color('#1b1d21')];
  rig.add(mesh);
  scene.add(rig, new HemisphereLight(0xfff4e9, 0x9a7065, 0.72), new AmbientLight(0xffd5c3, 0.1));
  function light(color: number, power: number, position: [number, number, number]) {
    const l = new DirectionalLight(color, power);
    l.position.set(...position);
    scene.add(l);
    if (position[0] < 0) {
      l.castShadow = true;
      const res = canvas.clientWidth > 500 ? 1024 : 512;
      l.shadow.mapSize.set(res, res);
      Object.assign(l.shadow.camera, { left: -2.3, right: 2.3, top: 2.3, bottom: -2.3, near: 0.2, far: 14 });
      l.shadow.camera.updateProjectionMatrix();
      l.shadow.normalBias = 0.006;
      l.shadow.bias = -0.00025;
    }
  }
  light(0xfff4dc, 3.45, [-3, 6, 4]);
  light(0xffe9e0, 2.9, [4, 3, -4]);
  light(0xf5f9ff, 0.72, [2, -3, 2]);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = initial,
    progress = 1,
    from = poses[index],
    fromColor = palette[index].clone();
  const temp = new Object3D(),
    pigment = new Color();
  const current = poses[initial].map((f) => ({
    pos: f.pos.clone(),
    rotation: f.rotation.clone(),
    size: f.size.clone(),
  }));
  function sculpt() {
    // Each slice follows the one before it in a short wave.
    const target = poses[index];
    pigment.copy(fromColor).lerp(palette[index], MathUtils.smoothstep(progress, 0, 1));
    for (let i = 0; i < panels; i++) {
      const f = current[i],
        p = from[i],
        q = target[i];
      const amount = MathUtils.smoothstep(progress - (0.24 * i) / panels, 0, 0.76);
      f.pos.lerpVectors(p.pos, q.pos, amount);
      f.rotation.slerpQuaternions(p.rotation, q.rotation, amount);
      f.size.lerpVectors(p.size, q.size, amount);
      temp.position.copy(f.pos);
      temp.quaternion.copy(f.rotation);
      temp.scale.set(f.size.x, f.size.y / 0.51, f.size.z / 0.035);
      temp.updateMatrix();
      mesh.setMatrixAt(i, temp.matrix);
      mesh.setColorAt(i, pigment);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
  let tx = 0,
    ty = 0,
    rx = 0,
    ry = 0,
    phase = 0,
    dx = 0,
    dy = 0,
    visible = true,
    active = true,
    spin = !paused,
    raf = 0,
    previous = 0;
  const draw = (now: number) => {
    raf = 0;
    if (!active || !visible || document.hidden) return;
    const dt = Math.min(0.05, (now - previous) / 1000 || 0.016);
    previous = now;
    const moving = spin;
    if (moving) phase += dt * 0.35;
    if (progress < 1) {
      progress = reduced.matches ? 1 : Math.min(1, progress + dt / 1.08);
      sculpt();
    }
    const scroll = reduced.matches ? 0 : Math.min(1, Math.max(0, scrollY / innerHeight));
    const fx = tx + dx + scroll * 0.43,
      fy = ty + dy + scroll * 0.92;
    rx = MathUtils.damp(rx, fx, 9, dt);
    ry = MathUtils.damp(ry, fy, 9, dt);
    rig.rotation.set(
      -0.4 + rx + 0.18 * Math.sin(phase * 0.92),
      -0.34 + ry + 0.32 * Math.sin(phase * 0.83),
      -0.32 + phase * 0.2,
      'YXZ',
    );
    renderer.render(scene, camera);
    if (moving || progress < 1 || Math.abs(rx - fx) + Math.abs(ry - fy) > 0.001) wake();
  };
  function wake() {
    if (!raf && visible && active) raf = requestAnimationFrame(draw);
  }
  const size = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75, 1500 / Math.max(h, w)));
    renderer.setSize(w, h, false);
    // All three poses fit within radius 2.04 in any orientation.
    const span = 2.15;
    camera.left = -span * Math.max(1, w / h);
    camera.right = -camera.left;
    camera.top = span * Math.max(1, h / w);
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    wake();
  };
  const resize = new ResizeObserver(size);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    wake();
  });
  resize.observe(canvas);
  io.observe(canvas);
  document.addEventListener('visibilitychange', wake);
  window.addEventListener('scroll', wake, { passive: true });
  const motion = () => {
    spin = !reduced.matches;
    wake();
  };
  reduced.addEventListener('change', motion);
  sculpt();
  size();
  return {
    turn(x: number, y: number) {
      tx += y;
      ty += x;
      wake();
    },
    tilt(x: number, y: number) {
      if (!reduced.matches) {
        dx = y;
        dy = x;
        wake();
      }
    },
    play(value: boolean) {
      spin = value;
      wake();
    },
    change(next: number) {
      if (index === next) return;
      from = current.map((f) => ({ pos: f.pos.clone(), rotation: f.rotation.clone(), size: f.size.clone() }));
      fromColor.copy(pigment);
      progress = 0;
      index = next;
      tx = 0;
      ty = 0;
      wake();
    },
    destroy() {
      active = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      resize.disconnect();
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('scroll', wake);
      reduced.removeEventListener('change', motion);
      mesh.dispose();
      geometry.dispose();
      material.dispose();
      scene.children.forEach((o) => {
        if (o instanceof DirectionalLight) o.dispose();
      });
      renderer.dispose();
    },
  };
}
