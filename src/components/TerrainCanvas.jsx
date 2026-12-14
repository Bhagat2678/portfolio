import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  varying float vElevation;
  varying float vDist;

  float wave(vec2 p, float t) {
    float n = sin(p.x * 0.42 + t * 0.65) * cos(p.y * 0.38 - t * 0.48) * 0.65;
    n += sin((p.x + p.y) * 0.25 - t * 0.35) * 0.45;
    n += cos(p.x * 0.9 - p.y * 0.7 + t * 0.28) * 0.18;
    return n;
  }

  void main() {
    vec3 pos = position;
    float pointerDist = length(pos.xy - uPointer * vec2(7.5, 4.2));
    float ripple = exp(-pointerDist * 0.32) * 1.15;
    float elev = wave(pos.xy + vec2(0.0, uScroll * 1.8), uTime) + ripple;
    pos.z += elev;

    vElevation = elev;
    vDist = pointerDist;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(2.4 + ripple * 2.5, 1.5, 4.8);
  }
`;

const WIRE_FRAGMENT_SHADER = `
  uniform vec3 uLineColor;
  uniform vec3 uAccentColor;
  uniform float uBaseAlpha;
  varying float vElevation;
  varying float vDist;

  void main() {
    float peak = smoothstep(0.35, 1.45, vElevation);
    float focus = exp(-vDist * 0.35);
    vec3 col = mix(uLineColor, uAccentColor, clamp(peak * 0.55 + focus * 0.65, 0.0, 1.0));
    float alpha = clamp(uBaseAlpha + peak * 0.22 + focus * 0.35, 0.04, 0.85);
    gl_FragColor = vec4(col, alpha);
  }
`;

const POINT_FRAGMENT_SHADER = `
  uniform vec3 uAccentColor;
  uniform vec3 uTelemetryColor;
  varying float vElevation;
  varying float vDist;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float highlight = smoothstep(0.65, 1.4, vElevation);
    vec3 col = mix(uTelemetryColor, uAccentColor, smoothstep(4.0, 0.5, vDist));
    float alpha = (1.0 - d * 2.0) * (0.22 + highlight * 0.65);
    gl_FragColor = vec4(col, alpha);
  }
`;

function getPaletteHex(theme) {
  if (theme === 'light') {
    return { line: '#1A1A20', accent: '#C93216', telemetry: '#0F766E', baseAlpha: 0.14 };
  }
  return { line: '#F4F1EA', accent: '#FF4D2E', telemetry: '#2DD4BF', baseAlpha: 0.13 };
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

export default function TerrainCanvas() {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const uniformsRef = useRef(null);
  const themeRef = useRef(theme);
  const [fallback, setFallback] = useState(() => prefersReducedMotion());

  useEffect(() => {
    themeRef.current = theme;
    if (uniformsRef.current) {
      const palette = getPaletteHex(theme);
      uniformsRef.current.uLineColor.value.set(palette.line);
      uniformsRef.current.uAccentColor.value.set(palette.accent);
      uniformsRef.current.uTelemetryColor.value.set(palette.telemetry);
      uniformsRef.current.uBaseAlpha.value = palette.baseAlpha;
    }
  }, [theme]);

  useEffect(() => {
    if (fallback) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    let disposed = false;
    let frameId = 0;
    let renderer;
    let geometry;
    let wireMaterial;
    let pointMaterial;
    let io;
    let canvas;
    let onPointerMove;
    let onScroll;
    let onResize;
    let onContextLost;

    const cleanupResources = () => {
      cancelAnimationFrame(frameId);
      io?.disconnect();
      if (onPointerMove) window.removeEventListener('pointermove', onPointerMove);
      if (onScroll) window.removeEventListener('scroll', onScroll);
      if (onResize) window.removeEventListener('resize', onResize);
      if (canvas && onContextLost) canvas.removeEventListener('webglcontextlost', onContextLost);
      geometry?.dispose();
      wireMaterial?.dispose();
      pointMaterial?.dispose();
      renderer?.dispose();
      uniformsRef.current = null;
    };

    const init = async () => {
      try {
        const THREE = await import('three');
        if (disposed || !container) return;

        canvas = document.createElement('canvas');
        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });

        const width = container.clientWidth || window.innerWidth || 1;
        const height = container.clientHeight || window.innerHeight || 1;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.display = 'block';
        container.innerHTML = '';
        container.appendChild(canvas);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
        camera.position.set(0, -5.8, 6.4);
        camera.lookAt(0, 0.4, 0);

        const palette = getPaletteHex(themeRef.current);
        const sharedUniforms = {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uScroll: { value: 0 },
          uLineColor: { value: new THREE.Color(palette.line) },
          uAccentColor: { value: new THREE.Color(palette.accent) },
          uTelemetryColor: { value: new THREE.Color(palette.telemetry) },
          uBaseAlpha: { value: palette.baseAlpha },
        };
        uniformsRef.current = sharedUniforms;

        geometry = new THREE.PlaneGeometry(22, 14, 68, 44);
        wireMaterial = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: WIRE_FRAGMENT_SHADER,
          uniforms: sharedUniforms,
          wireframe: true,
          transparent: true,
          depthWrite: false,
        });
        scene.add(new THREE.Mesh(geometry, wireMaterial));

        pointMaterial = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: POINT_FRAGMENT_SHADER,
          uniforms: sharedUniforms,
          transparent: true,
          depthWrite: false,
        });
        scene.add(new THREE.Points(geometry, pointMaterial));

        const targetPointer = new THREE.Vector2(0, 0);
        let isVisible = true;

        onPointerMove = (e) => {
          targetPointer.x = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
          targetPointer.y = -((e.clientY / (window.innerHeight || 1)) * 2 - 1);
        };

        onScroll = () => {
          sharedUniforms.uScroll.value = Math.min(window.scrollY / 900, 2.5);
        };

        onResize = () => {
          if (!container || disposed) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          if (w <= 0 || h <= 0) return;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        onContextLost = (e) => {
          e.preventDefault();
          cleanupResources();
          if (!disposed) setFallback(true);
        };

        io = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.01 }
        );
        io.observe(container);

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);
        canvas.addEventListener('webglcontextlost', onContextLost);

        const clock = new THREE.Clock();
        const renderLoop = () => {
          if (disposed) return;
          frameId = requestAnimationFrame(renderLoop);
          if (!isVisible || document.hidden) return;
          sharedUniforms.uTime.value = clock.getElapsedTime();
          sharedUniforms.uPointer.value.lerp(targetPointer, 0.06);
          renderer.render(scene, camera);
        };
        renderLoop();
      } catch {
        cleanupResources();
        if (!disposed) setFallback(true);
      }
    };

    init();

    return () => {
      disposed = true;
      cleanupResources();
    };
  }, [fallback]);

  if (fallback) {
    return (
      <div
        data-testid="terrain-fallback"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grid-fallback opacity-90"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
