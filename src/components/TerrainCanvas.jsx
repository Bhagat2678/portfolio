import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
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

function getThemeColors(theme) {
  if (theme === 'light') {
    return {
      line: new THREE.Color('#1A1A20'),
      accent: new THREE.Color('#E63E1F'),
      telemetry: new THREE.Color('#0F766E'),
      baseAlpha: 0.14,
    };
  }
  return {
    line: new THREE.Color('#F4F1EA'),
    accent: new THREE.Color('#FF4D2E'),
    telemetry: new THREE.Color('#2DD4BF'),
    baseAlpha: 0.13,
  };
}

function canInitWebGL() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false;
  try {
    const testCanvas = document.createElement('canvas');
    return Boolean(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function TerrainCanvas() {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const uniformsRef = useRef(null);
  const [fallback, setFallback] = useState(() => !canInitWebGL());

  useEffect(() => {
    if (uniformsRef.current) {
      const palette = getThemeColors(theme);
      uniformsRef.current.uLineColor.value.copy(palette.line);
      uniformsRef.current.uAccentColor.value.copy(palette.accent);
      uniformsRef.current.uTelemetryColor.value.copy(palette.telemetry);
      uniformsRef.current.uBaseAlpha.value = palette.baseAlpha;
    }
  }, [theme]);

  useEffect(() => {
    if (fallback) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let frameId;
    let disposed = false;

    try {
      const canvas = document.createElement('canvas');
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight
      );
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.display = 'block';
      container.innerHTML = '';
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        48,
        (container.clientWidth || window.innerWidth) /
          (container.clientHeight || window.innerHeight),
        0.1,
        100
      );
      camera.position.set(0, -5.8, 6.4);
      camera.lookAt(0, 0.4, 0);

      const palette = getThemeColors(theme);
      const sharedUniforms = {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
        uLineColor: { value: palette.line },
        uAccentColor: { value: palette.accent },
        uTelemetryColor: { value: palette.telemetry },
        uBaseAlpha: { value: palette.baseAlpha },
      };
      uniformsRef.current = sharedUniforms;

      const geometry = new THREE.PlaneGeometry(22, 14, 68, 44);
      const wireMaterial = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: WIRE_FRAGMENT_SHADER,
        uniforms: sharedUniforms,
        wireframe: true,
        transparent: true,
        depthWrite: false,
      });
      const wireMesh = new THREE.Mesh(geometry, wireMaterial);
      scene.add(wireMesh);

      const pointMaterial = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: POINT_FRAGMENT_SHADER,
        uniforms: sharedUniforms,
        transparent: true,
        depthWrite: false,
      });
      const points = new THREE.Points(geometry, pointMaterial);
      scene.add(points);

      const targetPointer = new THREE.Vector2(0, 0);
      let isVisible = true;

      const onPointerMove = (e) => {
        targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      };

      const onScroll = () => {
        sharedUniforms.uScroll.value = Math.min(window.scrollY / 900, 2.5);
      };

      const onResize = () => {
        if (!container || disposed) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const onContextLost = (e) => {
        e.preventDefault();
        setFallback(true);
      };

      const io = new IntersectionObserver(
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

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        io.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        geometry.dispose();
        wireMaterial.dispose();
        pointMaterial.dispose();
        renderer.dispose();
        uniformsRef.current = null;
      };
    } catch {
      return undefined;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
