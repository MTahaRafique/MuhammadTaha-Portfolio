import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PERSONAL_INFO } from '../data/portfolio';
import type { AccentTheme, ThemeMode } from '../hooks/useTheme';

interface EarthGlobeProps {
  mode: ThemeMode;
  accent: AccentTheme;
}

const isSoftwareGl = (() => {
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
})();

function latLngToVector3(
  latDeg: number,
  lngDeg: number,
  radius: number,
  out: THREE.Vector3
) {
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lngDeg + 180) * (Math.PI / 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
  return out;
}

export function EarthGlobe({ mode: _mode, accent: _accent }: EarthGlobeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 4.05);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Subtle deep-space starfield with warm/cool tints
    const starCount = 340;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 8 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);

      const tint = Math.random();
      if (tint > 0.82) {
        starColors[i * 3] = 0.78;
        starColors[i * 3 + 1] = 0.88;
        starColors[i * 3 + 2] = 1.0;
      } else if (tint < 0.12) {
        starColors[i * 3] = 1.0;
        starColors[i * 3 + 1] = 0.91;
        starColors[i * 3 + 2] = 0.76;
      } else {
        starColors[i * 3] = 0.95;
        starColors[i * 3 + 1] = 0.97;
        starColors[i * 3 + 2] = 1.0;
      }
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Sun direction vector (illuminating South Asia / Middle East nicely on load)
    const sunDir = new THREE.Vector3(4.5, 1.8, 3.6).normalize();

    // Earth Assembly (realistic axial tilt)
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = 0.18;
    scene.add(tiltGroup);

    const globeGroup = new THREE.Group();
    tiltGroup.add(globeGroup);

    // Start centered on South Asia / Pakistan
    globeGroup.rotation.y = -((PERSONAL_INFO.location.lng + 90) * Math.PI) / 180;
    globeGroup.rotation.x = 0.34;

    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    let renderOnce = () => {};
    const onTexReady = () => renderOnce();

    const configureTex = (tex: THREE.Texture, isColor: boolean) => {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = Math.min(maxAniso, 8);
      if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const dayTex = configureTex(loader.load('/assets/earth/earth-day.jpg', onTexReady), true);
    const nightTex = configureTex(loader.load('/assets/earth/earth-night.jpg', onTexReady), true);
    const waterTex = configureTex(loader.load('/assets/earth/earth-water.png', onTexReady), false);
    const bumpTex = configureTex(loader.load('/assets/earth/earth-bump.png', onTexReady), false);
    const cloudTex = configureTex(loader.load('/assets/earth/earth-clouds.png', onTexReady), false);

    const radius = 1.26;

    // Single-pass photorealistic NASA Blue Marble + Black Marble shader
    const earthGeo = new THREE.SphereGeometry(radius, 64, 48);
    const earthMat = new THREE.ShaderMaterial({
      uniforms: {
        uDayMap: { value: dayTex },
        uNightMap: { value: nightTex },
        uWaterMap: { value: waterTex },
        uBumpMap: { value: bumpTex },
        uSunDir: { value: sunDir.clone() },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPosition.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uDayMap;
        uniform sampler2D uNightMap;
        uniform sampler2D uWaterMap;
        uniform sampler2D uBumpMap;
        uniform vec3 uSunDir;

        varying vec2 vUv;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;

        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 L = normalize(uSunDir);
          vec3 V = normalize(cameraPosition - vWorldPos);

          // Sample NASA satellite textures (day/night auto-decoded from sRGB to linear)
          vec3 dayColor = texture2D(uDayMap, vUv).rgb;
          vec3 nightColor = texture2D(uNightMap, vUv).rgb;
          float waterMask = texture2D(uWaterMap, vUv).r;

          // Subtle micro relief shading from real global elevation map
          float hC = texture2D(uBumpMap, vUv).r;
          float hR = texture2D(uBumpMap, vUv + vec2(0.0008, 0.0)).r;
          float hU = texture2D(uBumpMap, vUv + vec2(0.0, 0.0016)).r;
          float relief = clamp(1.0 + (hR - hC) * 4.2 + (hU - hC) * 2.4, 0.68, 1.32);

          // Diffuse daylight lighting with natural orbital shadow rolloff
          float sunDot = dot(N, L);
          float dayFactor = smoothstep(-0.18, 0.30, sunDot);
          float wrappedDiffuse = clamp((sunDot + 0.18) / 1.18, 0.0, 1.0);

          // Crisp sunlit continents and rich deep sapphire oceans
          vec3 sunlit = dayColor * relief * (0.06 + 1.48 * wrappedDiffuse);

          // Realistic sunlight specular glint strictly over oceans & seas
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 54.0) * waterMask * smoothstep(0.0, 0.32, sunDot);
          sunlit += vec3(0.95, 0.98, 1.0) * spec * 0.78;

          // Real NASA night-side city lights glowing exclusively on the dark side
          float nightMask = smoothstep(0.10, -0.24, sunDot);
          vec3 nightBase = dayColor * vec3(0.015, 0.028, 0.065);
          vec3 cityLights = nightColor * 2.35 * nightMask;

          vec3 color = mix(nightBase + cityLights, sunlit, dayFactor);

          // Subtle warm golden twilight scattering along sunrise/sunset terminator
          float terminator = exp(-pow((sunDot + 0.02) * 7.2, 2.0));
          color += vec3(0.92, 0.34, 0.09) * terminator * (0.06 + 0.10 * (1.0 - waterMask));

          // Inner blue Rayleigh horizon atmospheric scatter
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);
          float atmosSun = smoothstep(-0.35, 0.55, sunDot);
          vec3 horizonColor = mix(vec3(0.02, 0.08, 0.32), vec3(0.14, 0.46, 1.0), atmosSun);
          color += horizonColor * fresnel * (0.28 + 0.75 * atmosSun);

          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // Real NASA global cloud deck floating slightly above the surface
    const cloudGeo = new THREE.SphereGeometry(radius * 1.016, 48, 36);
    const cloudMat = new THREE.ShaderMaterial({
      uniforms: {
        uCloudMap: { value: cloudTex },
        uSunDir: { value: sunDir.clone() },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        void main() {
          vUv = uv;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uCloudMap;
        uniform vec3 uSunDir;
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        void main() {
          float density = texture2D(uCloudMap, vUv).r;
          float sunDot = dot(normalize(vWorldNormal), normalize(uSunDir));
          float lit = smoothstep(-0.30, 0.42, sunDot);
          vec3 col = mix(vec3(0.03, 0.06, 0.14), vec3(0.95, 0.97, 1.0), lit);
          float alpha = smoothstep(0.15, 0.85, density) * (0.20 + 0.52 * lit);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    cloudMesh.renderOrder = 2;
    globeGroup.add(cloudMesh);

    // Outer directional Rayleigh scattering atmospheric halo (ISS orbital glow)
    const outerAtmosGeo = new THREE.SphereGeometry(radius * 1.135, 48, 36);
    const outerAtmosMat = new THREE.ShaderMaterial({
      uniforms: {
        uSunDir: { value: sunDir.clone() },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vWorldNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uSunDir;
        varying vec3 vNormal;
        varying vec3 vWorldNormal;
        void main() {
          float rim = pow(max(0.0, 0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.5);
          float sunSide = smoothstep(-0.45, 0.55, dot(normalize(vWorldNormal), normalize(uSunDir)));
          vec3 atmosCol = mix(vec3(0.02, 0.09, 0.42), vec3(0.14, 0.52, 1.0), sunSide);
          gl_FragColor = vec4(atmosCol, 1.0) * rim * (0.35 + 1.15 * sunSide);
          #include <colorspace_fragment>
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const outerAtmosMesh = new THREE.Mesh(outerAtmosGeo, outerAtmosMat);
    globeGroup.add(outerAtmosMesh);

    // Precision metallic + ruby location marker pin at Jhelum, Pakistan
    const pinAnchor = new THREE.Group();
    const pos = new THREE.Vector3();
    latLngToVector3(
      PERSONAL_INFO.location.lat,
      PERSONAL_INFO.location.lng,
      radius,
      pos
    );
    pinAnchor.position.copy(pos);
    const normal = pos.clone().normalize();
    pinAnchor.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

    const stemGeo = new THREE.CylinderGeometry(0.01, 0.004, 0.16, 10);
    const stemMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.y = 0.08;
    pinAnchor.add(stem);

    const headGeo = new THREE.SphereGeometry(0.04, 14, 14);
    const headMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 0.17;
    pinAnchor.add(head);

    const ringGeo = new THREE.RingGeometry(0.048, 0.076, 28);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfca5a5,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const surfaceRing = new THREE.Mesh(ringGeo, ringMat);
    surfaceRing.rotation.x = -Math.PI / 2;
    surfaceRing.position.y = 0.012;
    pinAnchor.add(surfaceRing);

    globeGroup.add(pinAnchor);

    // Drag-to-rotate with smooth exponential damping
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let targetRotX = globeGroup.rotation.x;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      globeGroup.rotation.y += dx * 0.0065;
      velX = dx * 0.004;
      targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.005, -0.6, 0.85);
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 340;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let frameId = 0;
    let disposed = false;
    let inView = true;
    let lastTime = performance.now();

    function scheduleNext() {
      if (disposed || !inView) return;
      if (isSoftwareGl) {
        frameId = window.setTimeout(() => tick(performance.now()), 90);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    function tick(now: number) {
      if (disposed || !inView) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDragging) {
        if (!prefersReduced) {
          globeGroup.rotation.y += dt * 0.12 + velX;
          cloudMesh.rotation.y += dt * 0.032;
          stars.rotation.y += dt * 0.006;
        } else {
          globeGroup.rotation.y += velX;
        }
        velX = THREE.MathUtils.damp(velX, 0, 5, dt);
      }

      globeGroup.rotation.x = THREE.MathUtils.damp(
        globeGroup.rotation.x,
        targetRotX,
        6,
        dt
      );

      const wave = 1 + Math.sin(now * 0.0032) * 0.34;
      surfaceRing.scale.setScalar(wave);
      ringMat.opacity = Math.max(0.15, 0.9 - (wave - 1) * 1.6);

      renderer.render(scene, camera);
      scheduleNext();
    }

    // Pause WebGL rendering completely when scrolled offscreen for 60fps smooth scrolling!
    const viewObserver = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible === inView) return;
        inView = visible;
        if (inView) {
          lastTime = performance.now();
          scheduleNext();
        } else {
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
        }
      },
      { threshold: 0.02 }
    );
    viewObserver.observe(container);

    renderOnce = () => {
      if (!disposed) {
        renderer.render(scene, camera);
      }
    };

    // Draw first frame immediately and kick off loop
    renderOnce();
    scheduleNext();

    return () => {
      disposed = true;
      viewObserver.disconnect();
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      starGeo.dispose();
      starMat.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      outerAtmosGeo.dispose();
      outerAtmosMat.dispose();
      stemGeo.dispose();
      stemMat.dispose();
      headGeo.dispose();
      headMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      dayTex.dispose();
      nightTex.dispose();
      waterTex.dispose();
      bumpTex.dispose();
      cloudTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[275px] w-full cursor-grab touch-none select-none overflow-hidden rounded-lg active:cursor-grabbing sm:h-[315px]"
      aria-label="Interactive photorealistic NASA Blue Marble 3D Earth with real city lights, ocean glint, clouds, atmosphere, and Jhelum Pakistan marker"
      role="img"
    />
  );
}
