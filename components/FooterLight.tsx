'use client';

import { useEffect, useRef } from 'react';

// 71 light samples from the recording at 10 Hz, plus 13 to close the loop.
// Each tile stores the warm and bright parts of the light in red and green.
const columns = 6;
const rows = 14;
const sampleRate = 10;
const aspect = 2274 / 916;

const fragmentShader = `
  uniform sampler2D lightMap;
  uniform vec2 grid;
  uniform float frame;
  varying vec2 vUv;

  vec2 sampleLight(float index) {
    vec2 tile = vec2(mod(index, grid.x), mod(floor(index / grid.x), grid.y));
    // Keep the bilinear filter inside the current tile.
    vec2 inset = 0.5 * grid / vec2(textureSize(lightMap, 0));
    vec2 uv = clamp(vUv, inset, 1.0 - inset);
    return texture2D(lightMap, (tile + uv) / grid).rg;
  }

  void main() {
    float i = floor(frame);
    float t = fract(frame);
    vec2 a = sampleLight(i - 1.0);
    vec2 b = sampleLight(i);
    vec2 c = sampleLight(i + 1.0);
    vec2 d = sampleLight(i + 2.0);

    // Catmull-Rom interpolation keeps velocity continuous between samples.
    vec2 light = mix(b, c, smoothstep(0.0, 1.0, t))
               + 0.5 * t * (1.0 - t) * mix(c - a, b - d, t);
    vec3 shadow = vec3(168.0, 112.0, 45.0);
    vec3 sun = vec3(231.0, 161.0, 64.0);
    vec3 color = mix(shadow, sun, clamp(light.rgg, 0.0, 1.0));
    gl_FragColor = vec4(color / 255.0, 1.0);
  }
`;

async function createLight(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const THREE = await import('three');
  if (signal.aborted) return;
  const texture = await new THREE.TextureLoader().loadAsync('/footer-light-map.webp');
  if (signal.aborted) return;
  const context = canvas.getContext('webgl2', { alpha: false, depth: false });
  if (!context) return;

  texture.flipY = false;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  const renderer = new THREE.WebGLRenderer({ canvas, context });
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const scene = new THREE.Scene();
  const crop = new THREE.Vector2();
  const frame = { value: 0 };
  const material = new THREE.ShaderMaterial({
    uniforms: {
      lightMap: { value: texture },
      grid: { value: new THREE.Vector2(columns, rows) },
      crop: { value: crop },
      frame,
    },
    vertexShader: `
      uniform vec2 crop;
      varying vec2 vUv;
      void main() {
        vUv = (vec2(uv.x, 1.0 - uv.y) - 0.5) * crop + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
  });
  const plane = new THREE.PlaneGeometry(2, 2);
  scene.add(new THREE.Mesh(plane, material));

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = width / height / aspect;
    crop.set(Math.min(1, ratio), Math.min(1, 1 / ratio));
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let previousTime: number | undefined;
  function animate(time: number) {
    const elapsed = time - (previousTime ?? time);
    previousTime = time;
    frame.value = (frame.value + elapsed * sampleRate / 1000) % (columns * rows);
    renderer.render(scene, camera);
  }

  return {
    play(enabled: boolean) {
      previousTime = undefined;
      renderer.setAnimationLoop(enabled ? animate : null);
    },
    dispose() {
      observer.disconnect();
      renderer.setAnimationLoop(null);
      plane.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    },
  };
}

export default function FooterLight() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const controller = new AbortController();
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let light: ReturnType<typeof createLight> | undefined;

    const update = () => {
      const enabled = visible && !motion.matches && !document.hidden;
      if (enabled && !light) {
        // The CSS still covers loading, reduced motion and unavailable WebGL.
        light = createLight(canvas, controller.signal).catch(() => undefined);
      }
      light?.then(animation => animation?.play(enabled));
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { rootMargin: '120px' });
    observer.observe(canvas);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);

    return () => {
      controller.abort();
      observer.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      light?.then(animation => animation?.dispose());
    };
  }, []);

  return <canvas ref={ref} className="FooterTop_canvas" aria-hidden="true" />;
}
