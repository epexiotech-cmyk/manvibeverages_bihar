import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { siteConfig } from '../config/siteConfig';

interface Bottle3DProps {
  className?: string;
}

interface WaterDrop {
  mesh: THREE.Mesh;
  active: boolean;
  x: number;
  y: number;
  z: number;
  vy: number;
  vx: number;
  vz: number;
  phase: number;
}

interface SplashParticle {
  mesh: THREE.Mesh;
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Analytical outer radius profile R(y) for normalized bottle height y in [0.0, 9.35].
 */
function getBottleRadius(y: number): number {
  if (y <= 0.14) {
    const t = y / 0.14;
    return 1.20 * Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t)));
  }
  if (y < 0.95) {
    const t = smoothstep(0.14, 0.95, y);
    return 1.20 + (1.46 - 1.20) * t;
  }
  if (y < 1.75) {
    const t = smoothstep(0.95, 1.75, y);
    let r = 1.46 + (1.48 - 1.46) * t;
    r += Math.exp(-Math.pow((y - 1.08) / 0.035, 2)) * 0.032;
    r += Math.exp(-Math.pow((y - 1.32) / 0.035, 2)) * 0.032;
    r += Math.exp(-Math.pow((y - 1.56) / 0.035, 2)) * 0.032;
    return r;
  }
  if (y < 3.45) {
    const t = smoothstep(1.75, 3.45, y);
    return 1.48 + (1.20 - 1.48) * t;
  }
  if (y < 4.95) {
    const t = smoothstep(3.45, 4.95, y);
    return 1.20 + (1.46 - 1.20) * t;
  }
  if (y <= 7.35) {
    let r = 1.46;
    const ringBottom = Math.exp(-Math.pow((y - 4.97) / 0.032, 2)) * 0.03;
    const ringTop = Math.exp(-Math.pow((y - 7.33) / 0.032, 2)) * 0.03;
    r += ringBottom + ringTop;
    return r;
  }
  if (y < 8.80) {
    const t = (y - 7.35) / (8.80 - 7.35);
    let r = 1.46 * (1 - Math.pow(t, 1.55)) + 0.56 * Math.pow(t, 1.55);
    const sRing1 = Math.exp(-Math.pow((y - 7.50) / 0.03, 2)) * 0.028;
    const sRing2 = Math.exp(-Math.pow((y - 7.72) / 0.03, 2)) * 0.026;
    r += sRing1 + sRing2;
    return r;
  }
  let r = 0.56;
  const neckRing = Math.exp(-Math.pow((y - 9.04) / 0.032, 2)) * 0.13;
  r += neckRing;
  return r;
}

function buildSculptedBottleGeometry(
  radialSegments = 128,
  heightSegments = 180,
  yMax = 9.35,
  scaleFactor = 1.0,
  includeRibs = true
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegments; iy++) {
    const v = iy / heightSegments;
    const y = v * yMax;
    const baseR = getBottleRadius(y) * scaleFactor;

    for (let ix = 0; ix <= radialSegments; ix++) {
      const u = ix / radialSegments;
      const theta = u * Math.PI * 2;
      let r = baseR;

      if (includeRibs) {
        if (y >= 0.03 && y <= 0.96) {
          const lobeEnv = smoothstep(0.03, 0.22, y) * (1 - smoothstep(0.62, 0.95, y));
          const lobe = Math.cos(theta * 5);
          r += lobe * 0.11 * lobeEnv * scaleFactor;
        }
        if (y >= 1.72 && y <= 4.86) {
          const ribEnv = smoothstep(1.72, 2.02, y) * (1 - smoothstep(4.54, 4.86, y));
          const rawWave = Math.sin(theta * 3 + y * 13.0);
          const shapedWave = Math.sign(rawWave) * Math.pow(Math.abs(rawWave), 0.68);
          r += shapedWave * 0.055 * ribEnv * scaleFactor;
        }
      }

      const x = Math.sin(theta) * r;
      const z = Math.cos(theta) * r;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const rowStride = radialSegments + 1;
  for (let iy = 0; iy < heightSegments; iy++) {
    for (let ix = 0; ix < radialSegments; ix++) {
      const a = iy * rowStride + ix;
      const b = a + 1;
      const c = a + rowStride;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function createSpiralNormalTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;

    for (let py = 0; py < size; py++) {
      const v = 1.0 - py / size;
      const y = v * 9.35;
      const inRibZone = y >= 1.72 && y <= 4.86;
      const ribEnv = inRibZone
        ? smoothstep(1.72, 2.02, y) * (1 - smoothstep(4.54, 4.86, y))
        : 0;

      for (let px = 0; px < size; px++) {
        const u = px / size;
        const theta = u * Math.PI * 2;
        let nx = 0;
        let ny = 0;

        if (ribEnv > 0.001) {
          const phase = theta * 3 + y * 13.0;
          const deriv = Math.cos(phase) * ribEnv;
          nx = Math.max(-1, Math.min(1, deriv * 0.25));
          ny = Math.max(-1, Math.min(1, deriv * 0.65));
        }

        const idx = (py * size + px) * 4;
        data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
        data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
        data[idx + 2] = 255;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x04163d);

  const brightMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const topBox = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), brightMat);
  topBox.position.set(0, 10, 0);
  topBox.rotation.x = Math.PI / 2;
  envScene.add(topBox);

  const stripGeom = new THREE.PlaneGeometry(2.2, 20);
  const leftStrip = new THREE.Mesh(stripGeom, brightMat);
  leftStrip.position.set(-7.5, 0, 5.2);
  leftStrip.lookAt(0, 0, 0);
  envScene.add(leftStrip);

  const rightStrip = new THREE.Mesh(stripGeom, brightMat);
  rightStrip.position.set(7.5, 0, 5.2);
  rightStrip.lookAt(0, 0, 0);
  envScene.add(rightStrip);

  const keyStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 18), brightMat);
  keyStrip.position.set(3.4, 1.5, 9.2);
  keyStrip.lookAt(0, 0, 0);
  envScene.add(keyStrip);

  const cobaltMat = new THREE.MeshBasicMaterial({ color: 0x0033aa, side: THREE.DoubleSide });
  const backLeft = new THREE.Mesh(new THREE.PlaneGeometry(7, 18), cobaltMat);
  backLeft.position.set(-8, 0, -6);
  backLeft.lookAt(0, 0, 0);
  envScene.add(backLeft);

  const backRight = new THREE.Mesh(new THREE.PlaneGeometry(7, 18), cobaltMat);
  backRight.position.set(8, 0, -6);
  backRight.lookAt(0, 0, 0);
  envScene.add(backRight);

  const renderTarget = pmrem.fromScene(envScene, 0.03);
  pmrem.dispose();
  return renderTarget.texture;
}

function createBottleLabelCanvas(boyImg?: HTMLImageElement): HTMLCanvasElement {
  const width = 2048;
  const height = 768;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#BDE8FF');
  bg.addColorStop(0.18, '#F5FBFF');
  bg.addColorStop(0.72, '#FFFFFF');
  bg.addColorStop(1, '#BDE8FF');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width, 0);
  ctx.lineTo(width, 145);
  ctx.bezierCurveTo(width * 0.70, 190, width * 0.36, 60, 0, 135);
  ctx.closePath();
  const topWave = ctx.createLinearGradient(0, 0, width, 165);
  topWave.addColorStop(0, '#38BDF8');
  topWave.addColorStop(0.5, '#BAE6FD');
  topWave.addColorStop(1, '#0EA5E9');
  ctx.fillStyle = topWave;
  ctx.globalAlpha = 0.65;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, height - 120);
  ctx.bezierCurveTo(width * 0.28, height - 210, width * 0.42, height - 150, width * 0.50, height - 235);
  ctx.bezierCurveTo(width * 0.58, height - 160, width * 0.72, height - 250, width, height - 180);
  ctx.lineTo(width, height - 100);
  ctx.lineTo(0, height - 100);
  ctx.closePath();
  const botWave = ctx.createLinearGradient(0, height - 255, width, height - 100);
  botWave.addColorStop(0, '#0284C7');
  botWave.addColorStop(0.45, '#38BDF8');
  botWave.addColorStop(1, '#0EA5E9');
  ctx.fillStyle = botWave;
  ctx.globalAlpha = 0.72;
  ctx.fill();
  ctx.restore();

  const cx = width * 0.488;
  const leftX = width * 0.346;
  const rightX = width * 0.618;

  if (boyImg && boyImg.complete && boyImg.naturalWidth > 0) {
    const srcX = boyImg.naturalWidth * 0.16;
    const srcW = boyImg.naturalWidth * 0.84;
    const srcH = boyImg.naturalHeight * 0.92;
    const destH = 440;
    const destW = (srcW / srcH) * destH;
    const destX = rightX - destW * 0.46;
    const destY = 74;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(destX, destY, destW, destH, 26);
    ctx.clip();
    ctx.drawImage(boyImg, srcX, 0, srcW, srcH, destX, destY, destW, destH);
    ctx.restore();
  }

  const bubbles = [
    { x: 0.422, y: 0.145, r: 10 },
    { x: 0.438, y: 0.135, r: 7 },
    { x: 0.436, y: 0.185, r: 13 },
    { x: 0.420, y: 0.215, r: 8 },
    { x: 0.434, y: 0.265, r: 16 },
    { x: 0.418, y: 0.295, r: 8 },
  ];
  for (const b of bubbles) {
    const bx = b.x * width;
    const by = b.y * height;
    const rg = ctx.createRadialGradient(bx - b.r * 0.32, by - b.r * 0.32, 1, bx, by, b.r);
    rg.addColorStop(0, '#FFFFFF');
    rg.addColorStop(0.5, '#7DD3FC');
    rg.addColorStop(1, '#0284C7');
    ctx.beginPath();
    ctx.arc(bx, by, b.r, 0, Math.PI * 2);
    ctx.fillStyle = rg;
    ctx.fill();
  }

  ctx.fillStyle = '#051E4D';
  ctx.font = 'italic 800 21px Outfit, Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Purified with', leftX, 138);
  ctx.fillText('Multi-Stage', leftX, 165);
  ctx.fillText('Process', leftX, 192);

  const stages = [
    { label: 'RO Purified', y: 242, icon: 'filter' as const },
    { label: 'UV Treated', y: 294, icon: 'uv' as const },
    { label: 'OZONIZED', y: 346, icon: 'ozone' as const, highlight: true },
    { label: 'Multi-Stage', label2: 'Filtration', y: 400, icon: 'drop' as const },
  ];

  for (const st of stages) {
    ctx.save();
    ctx.fillStyle = st.highlight ? 'rgba(224, 242, 254, 0.98)' : 'rgba(255, 255, 255, 0.94)';
    ctx.beginPath();
    ctx.roundRect(leftX + 10, st.y - 19, 138, 38, 19);
    ctx.fill();
    ctx.lineWidth = st.highlight ? 2 : 1.5;
    ctx.strokeStyle = st.highlight ? '#0284C7' : '#BAE6FD';
    ctx.stroke();
    ctx.restore();

    const icX = leftX + 18;
    const icY = st.y;
    const icGrad = ctx.createRadialGradient(icX - 5, icY - 5, 2, icX, icY, 20);
    icGrad.addColorStop(0, '#38BDF8');
    icGrad.addColorStop(0.7, '#0284C7');
    icGrad.addColorStop(1, '#072761');
    ctx.beginPath();
    ctx.arc(icX, icY, 19, 0, Math.PI * 2);
    ctx.fillStyle = icGrad;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    ctx.strokeStyle = '#FFFFFF';
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 1.8;
    if (st.icon === 'filter') {
      ctx.fillRect(icX - 5, icY - 8, 10, 16);
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(icX - 3, icY - 3, 6, 2);
    } else if (st.icon === 'uv') {
      ctx.beginPath();
      ctx.arc(icX, icY, 5, 0, Math.PI * 2);
      ctx.fill();
      for (let a = 0; a < 8; a++) {
        const ang = (a / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(icX + Math.cos(ang) * 7, icY + Math.sin(ang) * 7);
        ctx.lineTo(icX + Math.cos(ang) * 11, icY + Math.sin(ang) * 11);
        ctx.stroke();
      }
    } else if (st.icon === 'ozone') {
      // Three-atom O3 cluster inside circular blue badge
      ctx.beginPath();
      ctx.arc(icX, icY - 5, 3.3, 0, Math.PI * 2);
      ctx.arc(icX - 5.5, icY + 4, 3.3, 0, Math.PI * 2);
      ctx.arc(icX + 5.5, icY + 4, 3.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(icX, icY - 9);
      ctx.bezierCurveTo(icX + 7, icY - 1, icX + 7, icY + 8, icX, icY + 10);
      ctx.bezierCurveTo(icX - 7, icY + 8, icX - 7, icY - 1, icX, icY - 9);
      ctx.fill();
    }

    ctx.fillStyle = '#051E4D';
    ctx.font = '800 15.5px Inter, sans-serif';
    if (st.label2) {
      ctx.fillText(st.label, leftX + 43, st.y - 8);
      ctx.fillText(st.label2, leftX + 43, st.y + 9);
    } else if (st.icon === 'ozone') {
      // Three-atom O3 cluster inside circular blue badge
      ctx.beginPath();
      ctx.arc(icX, icY - 5, 3.3, 0, Math.PI * 2);
      ctx.arc(icX - 5.5, icY + 4, 3.3, 0, Math.PI * 2);
      ctx.arc(icX + 5.5, icY + 4, 3.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillText(st.label, leftX + 43, st.y + 1);
    }
  }

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, 72);
  ctx.bezierCurveTo(cx + 38, 128, cx + 42, 172, cx, 196);
  ctx.bezierCurveTo(cx - 42, 172, cx - 38, 128, cx, 72);
  ctx.closePath();
  const dropGrad = ctx.createLinearGradient(cx - 28, 80, cx + 28, 195);
  dropGrad.addColorStop(0, '#38BDF8');
  dropGrad.addColorStop(0.5, '#0055CC');
  dropGrad.addColorStop(1, '#002277');
  ctx.fillStyle = dropGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx - 10, 144, 6.5, 16, -0.25, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#051E4D';
  ctx.font = 'italic 800 62px Outfit, sans-serif';
  ctx.fillText('Aquaessence', cx, 260);

  ctx.fillStyle = '#0038AA';
  ctx.font = 'italic 700 24px Outfit, sans-serif';
  ctx.fillText('The Essence of Purity', cx, 306);

  const ovalW = 304;
  const ovalH = 140;
  const ovalY = 468;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, ovalY, ovalW / 2, ovalH / 2, 0, 0, Math.PI * 2);
  const ovalGrad = ctx.createLinearGradient(
    cx - ovalW / 2,
    ovalY - ovalH / 2,
    cx + ovalW / 2,
    ovalY + ovalH / 2
  );
  ovalGrad.addColorStop(0, '#0038FF');
  ovalGrad.addColorStop(0.5, '#002B80');
  ovalGrad.addColorStop(1, '#04163D');
  ctx.fillStyle = ovalGrad;
  ctx.fill();
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, ovalY + 5, ovalW / 2 - 8, ovalH / 2 - 3, 0, 0.16 * Math.PI, 0.84 * Math.PI);
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 800 29px Outfit, sans-serif';
  ctx.fillText('Premium', cx, ovalY - 32);
  ctx.fillText('Packaged', cx, ovalY + 2);
  ctx.fillText('Drinking Water', cx, ovalY + 36);

  const qtyW = 132;
  const qtyH = 98;
  const qtyX = rightX - qtyW * 0.42;
  const qtyY = 452;
  ctx.save();
  ctx.fillStyle = '#002B80';
  ctx.beginPath();
  ctx.roundRect(qtyX, qtyY, qtyW, qtyH, 24);
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = 'italic 800 40px Outfit, sans-serif';
  ctx.fillText('1L', qtyX + qtyW / 2, qtyY + 36);
  ctx.fillStyle = '#BAE6FD';
  ctx.font = '700 16px Inter, sans-serif';
  ctx.fillText('Net Quantity', qtyX + qtyW / 2, qtyY + 72);
  ctx.restore();

  const barH = 104;
  const barY = height - barH;
  ctx.fillStyle = '#002B80';
  ctx.fillRect(0, barY, width, barH);

  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(0, barY, width, 3.5);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#BAE6FD';
  ctx.font = 'italic 600 17px Inter, sans-serif';
  ctx.fillText('A Product of', leftX, barY + 32);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 800 28px Outfit, sans-serif';
  ctx.fillText('Manvi Beverages', leftX, barY + 66);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.fillRect(cx - 28, barY + 24, 2.5, 54);

  const pinX = cx - 6;
  const pinY = barY + 53;
  ctx.beginPath();
  ctx.arc(pinX, pinY - 4, 9.5, Math.PI, 0);
  ctx.lineTo(pinX, pinY + 12);
  ctx.closePath();
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(pinX, pinY - 4, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#002B80';
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 700 20px Inter, sans-serif';
  ctx.fillText('Balthar, West Champaran, Bihar - 845307', pinX + 18, barY + 54);

  const backXs = [width * 0.125, width * 0.875];
  for (const bx of backXs) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#051E4D';
    ctx.font = '800 28px Outfit, sans-serif';
    ctx.fillText('AQUAESSENCE', bx, 250);
    ctx.fillStyle = '#0284C7';
    ctx.font = '700 21px Inter, sans-serif';
    ctx.fillText('Pure & Safe Drinking Water', bx, 295);
    ctx.fillStyle = '#334155';
    ctx.font = '600 19px Inter, sans-serif';
    ctx.fillText('manvibeverages.in', bx, 360);
    ctx.fillText('+91 7033703890', bx, 395);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 20px Inter, sans-serif';
    ctx.fillText('Manvi Beverages • Champaran', bx, barY + 54);
  }

  return canvas;
}

/**
 * Persistent scroll-driven 3D Aquaessence 1L bottle stage:
 * - Hero (top): sits on right side, cap closed, full bottle.
 * - Scroll into About: smoothly glides across to left column with spring physics,
 *   unscrews cap, and fills from 0% -> 92% via real-physics falling water droplets
 *   with harmonic slosh & splash crown particles.
 */
export function Bottle3D({ className = '' }: Bottle3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    const camZ = 25.0;
    camera.position.set(0, 0.0, camZ);
    camera.lookAt(0, 0.0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.localClippingEnabled = true;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const envTexture = createStudioEnvironment(renderer);
    scene.environment = envTexture;

    const ambientLight = new THREE.AmbientLight(0xe0f2fe, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
    keyLight.position.set(8, 12, 11);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x7dd3fc, 1.5);
    fillLight.position.set(-10, 4, 8);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.5);
    rimLight.position.set(-5, 9, -10);
    scene.add(rimLight);

    // Master rig positioned dynamically in world space
    const bottleRig = new THREE.Group();
    scene.add(bottleRig);

    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(0, -5.0, 0);
    bottleRig.add(bottleGroup);

    // 1. Sculpted Clear PET Outer Bottle
    const bottleGeom = buildSculptedBottleGeometry(128, 180, 9.35, 1.0, true);
    const spiralNormalTex = createSpiralNormalTexture();

    const petMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0044bb,
      metalness: 0.0,
      roughness: 0.04,
      transparent: true,
      opacity: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      reflectivity: 1.0,
      ior: 1.49,
      envMapIntensity: 2.4,
      normalMap: spiralNormalTex,
      normalScale: new THREE.Vector2(1.4, 1.4),
      side: THREE.FrontSide,
      depthWrite: false,
    });
    const bottleMesh = new THREE.Mesh(bottleGeom, petMaterial);
    bottleMesh.renderOrder = 3;
    bottleGroup.add(bottleMesh);

    const fresnelGlassMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      uniforms: {
        uEdgeColor: { value: new THREE.Color(0x0033aa) },
        uSkyColor: { value: new THREE.Color(0x38bdf8) },
        uLight1: { value: new THREE.Vector3(0.45, 0.72, 0.52).normalize() },
        uLight2: { value: new THREE.Vector3(-0.60, 0.42, 0.68).normalize() },
      },
      vertexShader: `
        varying vec3 vNormalW;
        varying vec3 vViewDir;
        varying float vLocalY;
        void main() {
          vLocalY = position.y;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uEdgeColor;
        uniform vec3 uSkyColor;
        uniform vec3 uLight1;
        uniform vec3 uLight2;
        varying vec3 vNormalW;
        varying vec3 vViewDir;
        varying float vLocalY;
        void main() {
          vec3 N = normalize(vNormalW);
          vec3 V = normalize(vViewDir);
          float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
          float labelMask = 1.0 - (smoothstep(4.92, 5.00, vLocalY) * (1.0 - smoothstep(7.30, 7.38, vLocalY)));
          float fresnel = pow(1.0 - ndotv, 2.8);
          vec3 edgeCol = mix(uSkyColor, uEdgeColor, smoothstep(0.12, 0.80, fresnel));
          float upHighlight = smoothstep(0.12, 0.48, N.y) * 0.55;
          float downCrease = smoothstep(-0.08, -0.42, N.y) * 0.58;
          vec3 H1 = normalize(uLight1 + V);
          vec3 H2 = normalize(uLight2 + V);
          float spec1 = pow(max(dot(N, H1), 0.0), 96.0);
          float spec2 = pow(max(dot(N, H2), 0.0), 64.0) * 0.6;
          float totalWhite = clamp((spec1 + spec2 + upHighlight) * labelMask, 0.0, 1.0);
          vec3 col = mix(edgeCol, uEdgeColor, clamp(downCrease * labelMask, 0.0, 1.0));
          col = mix(col, vec3(1.0), totalWhite);
          float alpha = clamp((fresnel * 0.68 + downCrease * 0.42) * labelMask + totalWhite * 0.88, 0.0, 0.96);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const fresnelMesh = new THREE.Mesh(bottleGeom, fresnelGlassMat);
    fresnelMesh.renderOrder = 4;
    bottleGroup.add(fresnelMesh);

    // 2. Inner Water Volume with dynamic clipping plane for smooth scroll-synced filling
    const waterClipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 3.15);
    const waterGeom = buildSculptedBottleGeometry(96, 110, 8.15, 0.95, true);
    const waterMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      metalness: 0.0,
      roughness: 0.05,
      transparent: true,
      opacity: 0.34,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.333,
      envMapIntensity: 1.8,
      depthWrite: false,
      clippingPlanes: [waterClipPlane],
    });
    const waterMesh = new THREE.Mesh(waterGeom, waterMaterial);
    waterMesh.renderOrder = 1;
    bottleGroup.add(waterMesh);

    // Dynamic Meniscus Disc + High-Contrast Rim Ring (scales & tilts with harmonic slosh physics)
    const meniscusGroup = new THREE.Group();
    bottleGroup.add(meniscusGroup);

    const meniscusDiscGeom = new THREE.CircleGeometry(1.0, 64);
    const meniscusDiscMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.58,
      roughness: 0.05,
      clearcoat: 1.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const meniscusDisc = new THREE.Mesh(meniscusDiscGeom, meniscusDiscMat);
    meniscusDisc.rotation.x = Math.PI / 2;
    meniscusGroup.add(meniscusDisc);

    const meniscusRingGeom = new THREE.TorusGeometry(0.98, 0.046, 16, 72);
    const meniscusRingMat = new THREE.MeshBasicMaterial({
      color: 0x0369a1,
      transparent: true,
      opacity: 0.92,
      toneMapped: false,
    });
    const meniscusRing = new THREE.Mesh(meniscusRingGeom, meniscusRingMat);
    meniscusRing.rotation.x = Math.PI / 2;
    meniscusGroup.add(meniscusRing);

    // 3. Opaque Front-Facing Wrapped Label
    const labelCanvas = createBottleLabelCanvas();
    const labelTexture = new THREE.CanvasTexture(labelCanvas);
    labelTexture.colorSpace = THREE.SRGBColorSpace;
    labelTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const labelGeom = new THREE.CylinderGeometry(1.462, 1.462, 2.40, 128, 1, true);
    labelGeom.rotateY(Math.PI);

    const labelMat = new THREE.MeshStandardMaterial({
      map: labelTexture,
      roughness: 0.20,
      metalness: 0.02,
      envMapIntensity: 0.45,
      transparent: false,
      depthWrite: true,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const labelMesh = new THREE.Mesh(labelGeom, labelMat);
    labelMesh.position.y = 6.15;
    labelMesh.renderOrder = 2;
    bottleGroup.add(labelMesh);

    const boyImg = new Image();
    boyImg.crossOrigin = 'anonymous';
    boyImg.src = siteConfig.assets.images.boyHoldingBottle;
    boyImg.onload = () => {
      const updated = createBottleLabelCanvas(boyImg);
      const ctx = labelCanvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, labelCanvas.width, labelCanvas.height);
        ctx.drawImage(updated, 0, 0);
        labelTexture.needsUpdate = true;
      }
    };

    // 4. Royal-Blue Ribbed Screw Cap (separates & unscrews dynamically)
    const capMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0038ff,
      roughness: 0.26,
      metalness: 0.05,
      clearcoat: 0.65,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.4,
    });
    const capInnerMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0022aa,
      roughness: 0.35,
      metalness: 0.05,
    });

    // Tamper-evident break-band stays on the neck
    const breakRingGeom = new THREE.CylinderGeometry(0.652, 0.664, 0.085, 64);
    const breakRing = new THREE.Mesh(breakRingGeom, capMaterial);
    breakRing.position.y = 9.18;
    bottleGroup.add(breakRing);

    // Movable Screw Cap Group (pivots around base of cap at y = 9.64)
    const capGroup = new THREE.Group();
    capGroup.position.set(0, 9.64, 0);
    bottleGroup.add(capGroup);

    const capBodyGeom = new THREE.CylinderGeometry(0.628, 0.640, 0.62, 64);
    const capBody = new THREE.Mesh(capBodyGeom, capInnerMaterial);
    capGroup.add(capBody);

    const capTopGeom = new THREE.CylinderGeometry(0.585, 0.635, 0.07, 64);
    const capTop = new THREE.Mesh(capTopGeom, capMaterial);
    capTop.position.y = 0.345;
    capGroup.add(capTop);

    const ribGeom = new THREE.BoxGeometry(0.022, 0.56, 0.038);
    const ribCount = 48;
    for (let i = 0; i < ribCount; i++) {
      const angle = (i / ribCount) * Math.PI * 2;
      const rib = new THREE.Mesh(ribGeom, capMaterial);
      rib.position.set(Math.sin(angle) * 0.642, 0, Math.cos(angle) * 0.642);
      rib.rotation.y = angle;
      capGroup.add(rib);
    }

    // 5. Real-Physics Falling Water Droplet Stream & Splash Crown Particles
    const dropGeom = new THREE.SphereGeometry(0.115, 20, 20);
    const dropMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: 0x0284c7,
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: 0.88,
      roughness: 0.03,
      metalness: 0.0,
      clearcoat: 1.0,
      ior: 1.333,
      envMapIntensity: 2.2,
    });

    const drops: WaterDrop[] = [];
    for (let i = 0; i < 28; i++) {
      const mesh = new THREE.Mesh(dropGeom, dropMat);
      mesh.visible = false;
      mesh.renderOrder = 5;
      bottleGroup.add(mesh);
      drops.push({
        mesh,
        active: false,
        x: 0,
        y: 14,
        z: 0,
        vy: 0,
        vx: 0,
        vz: 0,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const splashGeom = new THREE.SphereGeometry(0.045, 10, 10);
    const splashParticles: SplashParticle[] = [];
    for (let i = 0; i < 28; i++) {
      const mesh = new THREE.Mesh(splashGeom, dropMat);
      mesh.visible = false;
      mesh.renderOrder = 5;
      bottleGroup.add(mesh);
      splashParticles.push({
        mesh,
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.45,
      });
    }

    // Physics state
    let curX = 0;
    let xVel = 0;
    let curScale = 1.0;
    let curCapOpen = 0;
    let curWaterY = 8.15;
    let prevScrollY = window.scrollY;
    let scrollVelocity = 0;

    // Harmonic slosh state
    let sloshX = 0;
    let sloshZ = 0;
    let sloshVelX = 0;
    let sloshVelZ = 0;
    let dropSpawnTimer = 0;

    const spawnSplash = (hitX: number, hitY: number, hitZ: number) => {
      let spawned = 0;
      for (const p of splashParticles) {
        if (!p.active && spawned < 5) {
          p.active = true;
          p.x = hitX;
          p.y = hitY;
          p.z = hitZ;
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.8 + Math.random() * 1.4;
          p.vx = Math.cos(angle) * speed;
          p.vy = 1.4 + Math.random() * 1.6;
          p.vz = Math.sin(angle) * speed;
          p.life = 0;
          p.maxLife = 0.35 + Math.random() * 0.2;
          p.mesh.visible = true;
          spawned++;
        }
      }
      // Impulse on meniscus slosh
      sloshVelX += (Math.random() - 0.5) * 0.6;
      sloshVelZ += (Math.random() - 0.5) * 0.6;
    };

    const spawnDrop = (spawnLocalY: number) => {
      for (const d of drops) {
        if (!d.active) {
          d.active = true;
          d.x = (Math.random() - 0.5) * 0.12;
          // Emerge right from the bottom edge of the navbar water reservoir
          d.y = spawnLocalY + Math.random() * 0.25;
          d.z = (Math.random() - 0.5) * 0.12;
          d.vy = -1.8 - Math.random() * 1.1;
          d.vx = (Math.random() - 0.5) * 0.06;
          d.vz = (Math.random() - 0.5) * 0.06;
          d.phase = Math.random() * Math.PI * 2;
          d.mesh.visible = true;
          break;
        }
      }
    };

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;

      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const isDesktop = w >= 1024;
      const isTablet = w >= 640 && w < 1024;

      // Visible world dimensions at camZ
      const vFov = (camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(vFov / 2) * camZ;
      const visibleWidth = visibleHeight * (w / Math.max(1, h));

      // Scroll progress calculations
      const scrollY = window.scrollY;
      const rawScrollDelta = scrollY - prevScrollY;
      prevScrollY = scrollY;
      scrollVelocity = scrollVelocity * 0.85 + rawScrollDelta * 0.15;

      const heroEl = document.getElementById('home');
      const heroH = heroEl ? heroEl.offsetHeight : h;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);

      // heroProgress: 0 at top of Hero -> 1 when scrolled into About
      const heroProgress = smoothstep(heroH * 0.08, heroH * 0.72, scrollY);

      // fillProgress: 0 at About -> 1 near bottom Footer
      const fillStart = heroH * 0.52;
      const fillEnd = Math.max(fillStart + 200, maxScroll * 0.86);
      const fillProgress = Math.max(0, Math.min(1, (scrollY - fillStart) / (fillEnd - fillStart)));

      // Footer glide for mobile/tablet: smoothly move bottle to the right side near the footer
      const footerEl = document.getElementById('contact');
      const footerTop = footerEl ? footerEl.offsetTop - h * 0.65 : maxScroll * 0.86;
      const footerProgress = smoothstep(footerTop, maxScroll * 0.96, scrollY);

      // Horizontal glide target:
      // Desktop: +0.25w -> -0.27w
      // Tablet/Mobile: right in Hero -> left during middle sections -> right in Footer
      const targetX = isDesktop
        ? THREE.MathUtils.lerp(visibleWidth * 0.25, -visibleWidth * 0.27, heroProgress)
        : isTablet
        ? THREE.MathUtils.lerp(
            THREE.MathUtils.lerp(visibleWidth * 0.28, -visibleWidth * 0.32, heroProgress),
            visibleWidth * 0.28,
            footerProgress
          )
        : THREE.MathUtils.lerp(
            THREE.MathUtils.lerp(visibleWidth * 0.31, -visibleWidth * 0.34, heroProgress),
            visibleWidth * 0.30,
            footerProgress
          );

      // Damped spring physics for cinematic horizontal glide
      const stiffness = 28;
      const damping = 0.86;
      xVel += (targetX - curX) * stiffness * dt;
      xVel *= Math.pow(damping, dt * 60);
      curX += xVel * dt;

      // Scale & vertical position per breakpoint
      const targetScale = isDesktop
        ? THREE.MathUtils.lerp(0.96, 0.86, heroProgress)
        : isTablet
        ? THREE.MathUtils.lerp(0.66, 0.56, heroProgress)
        : THREE.MathUtils.lerp(0.50, 0.42, heroProgress);
      curScale += (targetScale - curScale) * 0.055;

      const targetY = isDesktop ? -0.85 : isTablet ? -0.95 : -0.85;
      bottleRig.position.set(curX, targetY, 0);
      bottleRig.scale.setScalar(curScale);

      // Momentum-driven gentle rotational tilt during glide
      bottleRig.rotation.z = THREE.MathUtils.clamp(-xVel * 0.018, -0.14, 0.14);
      bottleRig.rotation.y = THREE.MathUtils.clamp(xVel * 0.025, -0.22, 0.22);

      // Keep mobile/tablet clearly visible yet readable behind text in middle sections,
      // and bring opacity back up cleanly on the right side in Hero & Footer
      renderer.domElement.style.opacity = isDesktop
        ? '1'
        : heroProgress > 0.35 && footerProgress < 0.45
        ? '0.36'
        : '0.94';

      // Cap unscrewing physics (cinematic pace):
      const openWindow = smoothstep(0.55, 0.85, heroProgress) * (1 - smoothstep(0.92, 0.99, fillProgress));
      curCapOpen += (openWindow - curCapOpen) * 0.055;

      // Physically twist, lift, and move cap clearly aside
      capGroup.position.y = 9.64 + curCapOpen * 0.85;
      capGroup.position.x = curCapOpen * 1.45;
      capGroup.position.z = curCapOpen * 0.28;
      capGroup.rotation.y = curCapOpen * Math.PI * 3.5;
      capGroup.rotation.z = -curCapOpen * 0.42;

      // Scroll-synced water level: Full (8.15) in Hero, then fills 0% (0.25) -> 92% (8.15) from About to Footer
      const targetWaterY =
        heroProgress < 0.5
          ? THREE.MathUtils.lerp(8.15, 0.28, smoothstep(0.2, 0.5, heroProgress))
          : 0.28 + fillProgress * (8.15 - 0.28);

      curWaterY += (targetWaterY - curWaterY) * 0.065;

      // Update world-space clipping plane for inner water volume
      // Note: waterMesh is inside bottleGroup (y = -5.0) inside bottleRig (scale = curScale)
      const worldWaterY = bottleRig.position.y + (curWaterY - 5.0) * curScale;
      waterClipPlane.constant = worldWaterY;

      // Update meniscus disc & ring position + radius
      const meniscusR = Math.max(0.2, getBottleRadius(curWaterY) * 0.935);
      meniscusGroup.position.y = curWaterY;
      meniscusGroup.scale.set(meniscusR, 1, meniscusR);

      // Damped harmonic slosh physics driven by scrollVelocity & horizontal glide
      sloshVelX += (-sloshX * 36 - sloshVelX * 3.2 + scrollVelocity * 0.015) * dt;
      sloshVelZ += (-sloshZ * 36 - sloshVelZ * 3.2 - xVel * 0.04) * dt;
      sloshX += sloshVelX * dt;
      sloshZ += sloshVelZ * dt;
      meniscusGroup.rotation.x = THREE.MathUtils.clamp(sloshX, -0.18, 0.18);
      meniscusGroup.rotation.z = THREE.MathUtils.clamp(sloshZ, -0.18, 0.18);

      // Real-physics falling water droplets emerging from the top navbar reservoir
      const spawnLocalY = (visibleHeight * 0.41 - bottleRig.position.y) / Math.max(0.25, curScale) + 5.0;
      const shouldPour = curCapOpen > 0.65 && fillProgress < 0.92;
      if (shouldPour) {
        dropSpawnTimer += dt;
        if (dropSpawnTimer >= 0.065) {
          dropSpawnTimer = 0;
          spawnDrop(spawnLocalY);
        }
      }

      const gravity = 16.5;
      for (const d of drops) {
        if (!d.active) continue;
        d.vy -= gravity * dt;
        d.y += d.vy * dt;
        d.x += (d.vx + Math.sin(now * 0.004 + d.phase) * 0.08) * dt;
        d.z += d.vz * dt;

        // Teardrop stretching proportional to downward velocity
        const stretch = 1.0 + Math.min(1.4, Math.abs(d.vy) * 0.11);
        const invSqrt = 1 / Math.sqrt(stretch);
        d.mesh.position.set(d.x, d.y, d.z);
        d.mesh.scale.set(invSqrt, stretch, invSqrt);

        if (d.y <= curWaterY) {
          d.active = false;
          d.mesh.visible = false;
          spawnSplash(d.x, curWaterY + 0.04, d.z);
        }
      }

      // Splash crown particles
      for (const p of splashParticles) {
        if (!p.active) continue;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          p.mesh.visible = false;
          continue;
        }
        p.vy -= gravity * 0.85 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        const fade = 1 - p.life / p.maxLife;
        p.mesh.position.set(p.x, p.y, p.z);
        p.mesh.scale.setScalar(fade);
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      bottleGeom.dispose();
      spiralNormalTex.dispose();
      petMaterial.dispose();
      fresnelGlassMat.dispose();
      waterGeom.dispose();
      waterMaterial.dispose();
      meniscusDiscGeom.dispose();
      meniscusDiscMat.dispose();
      meniscusRingGeom.dispose();
      meniscusRingMat.dispose();
      labelGeom.dispose();
      labelMat.dispose();
      labelTexture.dispose();
      capBodyGeom.dispose();
      capTopGeom.dispose();
      breakRingGeom.dispose();
      ribGeom.dispose();
      capMaterial.dispose();
      capInnerMaterial.dispose();
      dropGeom.dispose();
      splashGeom.dispose();
      dropMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-20 w-full h-full select-none ${className}`}
    />
  );
}
