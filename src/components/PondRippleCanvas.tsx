import { type RefObject, useEffect, useRef } from 'react';

interface PondRippleCanvasProps {
  /** Ref to the parent Hero section that captures mouse/touch/click events */
  containerRef: RefObject<HTMLElement | null>;
  className?: string;
}

interface DropEvent {
  u: number;
  v: number;
  radius: number;
  strength: number;
}

const VERTEX_SHADER_SRC = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const STATE_HELPERS_FLOAT = `
  vec4 packState(float h, float prevH) {
    return vec4(h, prevH, 0.0, 1.0);
  }

  float readH(sampler2D tex, vec2 uv, vec2 texel) {
    return texture2D(tex, uv).r;
  }

  vec2 readState(sampler2D tex, vec2 uv) {
    return texture2D(tex, uv).rg;
  }
`;

const STATE_HELPERS_BYTE = `
  vec2 encode16(float v) {
    float n = clamp(v * 0.5 + 0.5, 0.0, 0.99998);
    float hi = floor(n * 255.0) / 255.0;
    float lo = fract(n * 255.0);
    return vec2(hi, lo);
  }

  float decode16(vec2 hl) {
    float n = hl.x + hl.y / 255.0;
    return (n - 0.5) * 2.0;
  }

  vec4 packState(float h, float prevH) {
    return vec4(encode16(h), encode16(prevH));
  }

  vec2 readState(sampler2D tex, vec2 uv) {
    vec4 s = texture2D(tex, uv);
    return vec2(decode16(s.rg), decode16(s.ba));
  }

  float readH(sampler2D tex, vec2 uv, vec2 texel) {
    // Manual bilinear interpolation for smooth wave normals on RGBA8 fallback
    vec2 f = fract(uv / texel - 0.5);
    vec2 base = (floor(uv / texel - 0.5) + 0.5) * texel;
    float h00 = decode16(texture2D(tex, base).rg);
    float h10 = decode16(texture2D(tex, base + vec2(texel.x, 0.0)).rg);
    float h01 = decode16(texture2D(tex, base + vec2(0.0, texel.y)).rg);
    float h11 = decode16(texture2D(tex, base + texel).rg);
    return mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);
  }
`;

const buildDropFragment = (helpers: string) => `
  precision highp float;
  uniform sampler2D u_state;
  uniform vec2 u_center;
  uniform float u_radius;
  uniform float u_strength;
  uniform float u_aspect;
  varying vec2 v_uv;

  ${helpers}

  void main() {
    vec2 st = readState(u_state, v_uv);
    float h = st.x;
    float prevH = st.y;

    vec2 diff = v_uv - u_center;
    diff.x *= u_aspect;
    float dist = length(diff);
    float drop = max(0.0, 1.0 - dist / u_radius);
    drop = 0.5 - cos(drop * 3.14159265) * 0.5;

    h = clamp(h + drop * u_strength, -1.0, 1.0);
    gl_FragColor = packState(h, prevH);
  }
`;

const buildUpdateFragment = (helpers: string) => `
  precision highp float;
  uniform sampler2D u_state;
  uniform vec2 u_texel;
  uniform float u_damping;
  varying vec2 v_uv;

  ${helpers}

  void main() {
    vec2 st = readState(u_state, v_uv);
    float h = st.x;
    float prevH = st.y;

    float hL = readState(u_state, v_uv - vec2(u_texel.x, 0.0)).x;
    float hR = readState(u_state, v_uv + vec2(u_texel.x, 0.0)).x;
    float hD = readState(u_state, v_uv - vec2(0.0, u_texel.y)).x;
    float hU = readState(u_state, v_uv + vec2(0.0, u_texel.y)).x;

    float nextH = ((hL + hR + hD + hU) * 0.5) - prevH;
    nextH *= u_damping;
    nextH = clamp(nextH, -1.0, 1.0);

    gl_FragColor = packState(nextH, h);
  }
`;

const buildRenderFragment = (helpers: string) => `
  precision highp float;
  uniform sampler2D u_state;
  uniform sampler2D u_backdrop;
  uniform vec2 u_texel;
  varying vec2 v_uv;

  ${helpers}

  void main() {
    float hL = readH(u_state, v_uv - vec2(u_texel.x, 0.0), u_texel);
    float hR = readH(u_state, v_uv + vec2(u_texel.x, 0.0), u_texel);
    float hD = readH(u_state, v_uv - vec2(0.0, u_texel.y), u_texel);
    float hU = readH(u_state, v_uv + vec2(0.0, u_texel.y), u_texel);

    vec2 grad = vec2(hL - hR, hD - hU);
    vec3 normal = normalize(vec3(grad * 3.1, 0.14));

    // Crisp physical UV refraction of the crystal-clear water backdrop
    vec2 refractedUv = clamp(v_uv + normal.xy * 0.045, 0.002, 0.998);
    vec3 baseColor = texture2D(u_backdrop, refractedUv).rgb;

    // Subtle chromatic dispersion only on sharper wave crests
    vec2 chromaOffset = normal.xy * 0.008;
    float rCh = texture2D(u_backdrop, clamp(refractedUv + chromaOffset, 0.002, 0.998)).r;
    float bCh = texture2D(u_backdrop, clamp(refractedUv - chromaOffset, 0.002, 0.998)).b;
    vec3 waterColor = vec3(mix(baseColor.r, rCh, 0.25), baseColor.g, mix(baseColor.b, bCh, 0.25));

    // Tight, glossy Phong specular highlights on wave crests
    vec3 lightDir = normalize(vec3(0.45, 0.62, 0.64));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 72.0);

    // Subtle dark-aqua shadow trough on the opposite side of each wave crest
    float trough = max(0.0, -dot(normal.xy, lightDir.xy));
    vec3 deepShadowColor = vec3(0.05, 0.36, 0.68);
    waterColor = mix(waterColor, deepShadowColor, clamp(trough * 0.28, 0.0, 0.22));

    // Crisp specular highlight + gentle crest sheen
    vec3 finalColor = waterColor + vec3(1.0, 1.0, 1.0) * (spec * 0.85);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertexSrc: string,
  fragmentSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertexSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSrc);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/**
 * Generates a clean, crystal-clear cyan/sky-to-cerulean water backdrop
 * (lighter on the left for crisp headline contrast, richer cerulean across center/right)
 * with minimal soft light pockets so pointer ripples stand out sharply.
 */
function createAquaBackdropCanvas(): HTMLCanvasElement {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#F3FAFF');
  grad.addColorStop(0.38, '#D7EFFD');
  grad.addColorStop(0.72, '#A5DCF9');
  grad.addColorStop(1, '#6BC3F2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Clean, smooth depth pockets without noisy stroked rings
  const pockets = [
    { x: 0.16, y: 0.35, r: 0.42, color: 'rgba(255, 255, 255, 0.55)' },
    { x: 0.72, y: 0.32, r: 0.46, color: 'rgba(14, 165, 233, 0.24)' },
    { x: 0.58, y: 0.74, r: 0.44, color: 'rgba(2, 132, 199, 0.22)' },
    { x: 0.85, y: 0.78, r: 0.36, color: 'rgba(11, 59, 140, 0.14)' },
  ];

  for (const p of pockets) {
    const rg = ctx.createRadialGradient(
      p.x * size,
      p.y * size,
      0,
      p.x * size,
      p.y * size,
      p.r * size
    );
    rg.addColorStop(0, p.color);
    rg.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, size, size);
  }

  return c;
}

/**
 * High-definition WebGL GLSL water refraction & displacement pond ripple effect
 * using an aspect-scaled 2D wave-equation ping-pong heightmap.
 */
export function PondRippleCanvas({ containerRef, className = '' }: PondRippleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) return;

    // Check for float texture + linear filtering support
    const floatExt = gl.getExtension('OES_texture_float');
    const floatLinearExt = gl.getExtension('OES_texture_float_linear');
    let useFloat = Boolean(floatExt && floatLinearExt);

    const rect0 = container.getBoundingClientRect();
    const initialAspect = Math.max(1, rect0.width) / Math.max(1, rect0.height);
    const simHeight = 512;
    const simWidth = Math.min(1024, Math.max(512, Math.round(simHeight * initialAspect)));

    const createSimTarget = (asFloat: boolean) => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, asFloat ? gl.LINEAR : gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, asFloat ? gl.LINEAR : gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      if (asFloat) {
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          simWidth,
          simHeight,
          0,
          gl.RGBA,
          gl.FLOAT,
          null
        );
      } else {
        const initData = new Uint8Array(simWidth * simHeight * 4);
        for (let i = 0; i < initData.length; i += 4) {
          initData[i] = 128;
          initData[i + 1] = 0;
          initData[i + 2] = 128;
          initData[i + 3] = 0;
        }
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          simWidth,
          simHeight,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          initData
        );
      }

      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      return { texture, fbo };
    };

    let targetA = createSimTarget(useFloat);
    if (useFloat && gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      gl.deleteFramebuffer(targetA.fbo);
      gl.deleteTexture(targetA.texture);
      useFloat = false;
      targetA = createSimTarget(false);
    }
    let targetB = createSimTarget(useFloat);

    const helpers = useFloat ? STATE_HELPERS_FLOAT : STATE_HELPERS_BYTE;
    const dropProgram = createProgram(gl, VERTEX_SHADER_SRC, buildDropFragment(helpers));
    const updateProgram = createProgram(gl, VERTEX_SHADER_SRC, buildUpdateFragment(helpers));
    const renderProgram = createProgram(gl, VERTEX_SHADER_SRC, buildRenderFragment(helpers));

    if (!dropProgram || !updateProgram || !renderProgram) {
      gl.deleteFramebuffer(targetA.fbo);
      gl.deleteFramebuffer(targetB.fbo);
      gl.deleteTexture(targetA.texture);
      gl.deleteTexture(targetB.texture);
      return;
    }

    // Fullscreen quad
    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    // Backdrop texture
    const backdropCanvas = createAquaBackdropCanvas();
    const backdropTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, backdropTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, backdropCanvas);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);

    let canvasWidth = 1;
    let canvasHeight = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = Math.max(1, Math.floor(rect.width * dpr));
      canvasHeight = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const pendingDrops: DropEvent[] = [];
    let lastMoveTime = 0;

    const toSimUv = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const u = (clientX - rect.left) / Math.max(1, rect.width);
      const v = 1.0 - (clientY - rect.top) / Math.max(1, rect.height);
      return { u, v };
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveTime < 16) return;
      lastMoveTime = now;
      const { u, v } = toSimUv(e.clientX, e.clientY);
      pendingDrops.push({ u, v, radius: 0.022, strength: 0.14 });
    };

    const handlePointerDown = (e: PointerEvent) => {
      const { u, v } = toSimUv(e.clientX, e.clientY);
      pendingDrops.push({ u, v, radius: 0.042, strength: 0.42 });
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown, { passive: true });

    // Gentle ambient droplets every ~2.8s
    pendingDrops.push({ u: 0.62, v: 0.54, radius: 0.032, strength: 0.24 });
    const ambientTimer = window.setInterval(() => {
      pendingDrops.push({
        u: 0.22 + Math.random() * 0.56,
        v: 0.22 + Math.random() * 0.56,
        radius: 0.028,
        strength: 0.22,
      });
    }, 2800);

    const bindQuad = (program: WebGLProgram) => {
      const loc = gl.getAttribLocation(program, 'a_position');
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    };

    const swapTargets = () => {
      const temp = targetA;
      targetA = targetB;
      targetB = temp;
    };

    let rafId = 0;

    const frame = () => {
      const aspect = canvasWidth / Math.max(1, canvasHeight);

      // 1. Apply queued pointer / ambient drops
      if (pendingDrops.length > 0) {
        gl.useProgram(dropProgram);
        bindQuad(dropProgram);
        gl.viewport(0, 0, simWidth, simHeight);

        const uStateLoc = gl.getUniformLocation(dropProgram, 'u_state');
        const uCenterLoc = gl.getUniformLocation(dropProgram, 'u_center');
        const uRadiusLoc = gl.getUniformLocation(dropProgram, 'u_radius');
        const uStrengthLoc = gl.getUniformLocation(dropProgram, 'u_strength');
        const uAspectLoc = gl.getUniformLocation(dropProgram, 'u_aspect');

        while (pendingDrops.length > 0) {
          const drop = pendingDrops.shift()!;
          gl.bindFramebuffer(gl.FRAMEBUFFER, targetB.fbo);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, targetA.texture);
          gl.uniform1i(uStateLoc, 0);
          gl.uniform2f(uCenterLoc, drop.u, drop.v);
          gl.uniform1f(uRadiusLoc, drop.radius);
          gl.uniform1f(uStrengthLoc, drop.strength);
          gl.uniform1f(uAspectLoc, aspect);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          swapTargets();
        }
      }

      // 2. Step 2D wave equation simulation
      gl.useProgram(updateProgram);
      bindQuad(updateProgram);
      gl.viewport(0, 0, simWidth, simHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, targetB.fbo);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, targetA.texture);
      gl.uniform1i(gl.getUniformLocation(updateProgram, 'u_state'), 0);
      gl.uniform2f(gl.getUniformLocation(updateProgram, 'u_texel'), 1 / simWidth, 1 / simHeight);
      gl.uniform1f(gl.getUniformLocation(updateProgram, 'u_damping'), 0.988);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      swapTargets();

      // 3. Render crisp refracted & specular-lit water surface
      gl.useProgram(renderProgram);
      bindQuad(renderProgram);
      gl.viewport(0, 0, canvasWidth, canvasHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, targetA.texture);
      gl.uniform1i(gl.getUniformLocation(renderProgram, 'u_state'), 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, backdropTex);
      gl.uniform1i(gl.getUniformLocation(renderProgram, 'u_backdrop'), 1);

      gl.uniform2f(gl.getUniformLocation(renderProgram, 'u_texel'), 1 / simWidth, 1 / simHeight);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(ambientTimer);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);

      gl.deleteFramebuffer(targetA.fbo);
      gl.deleteFramebuffer(targetB.fbo);
      gl.deleteTexture(targetA.texture);
      gl.deleteTexture(targetB.texture);
      gl.deleteTexture(backdropTex);
      gl.deleteBuffer(quadBuffer);
      gl.deleteProgram(dropProgram);
      gl.deleteProgram(updateProgram);
      gl.deleteProgram(renderProgram);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
