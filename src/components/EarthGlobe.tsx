import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-110m.json';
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

// Fast deterministic noise for realistic continents, mountain relief, and clouds
function hash2(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

function fbm(x: number, y: number, octaves = 5) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise(x * freq, y * freq) * amp;
    norm += amp;
    freq *= 2.05;
    amp *= 0.5;
  }
  return sum / norm;
}

// Major populated world hubs for subtle night-side city lights (lat, lng, radius, intensity)
const CITY_CLUSTERS: [number, number, number, number][] = [
  // Pakistan & South Asia
  [33.0, 73.7, 2.2, 1.0], // Jhelum / Islamabad / Lahore corridor
  [31.5, 74.3, 2.4, 1.0],
  [24.9, 67.0, 2.0, 0.9], // Karachi
  [28.6, 77.2, 3.2, 1.0], // Delhi
  [19.1, 72.9, 2.6, 0.9], // Mumbai
  [22.6, 88.4, 2.5, 0.85], // Kolkata
  [13.0, 77.6, 2.6, 0.8], // Bengaluru
  // Europe
  [51.5, -0.1, 2.8, 1.0], // London
  [48.9, 2.4, 3.0, 0.95], // Paris
  [50.9, 6.9, 3.2, 0.95], // Rhine-Ruhr
  [45.5, 9.2, 2.8, 0.9], // Milan
  [40.4, -3.7, 2.4, 0.8], // Madrid
  [55.8, 37.6, 2.8, 0.9], // Moscow
  [41.0, 29.0, 2.4, 0.85], // Istanbul
  // Middle East
  [25.2, 55.3, 2.2, 1.0], // Dubai
  [24.7, 46.7, 2.2, 0.85], // Riyadh
  [30.0, 31.2, 2.6, 0.95], // Cairo / Nile delta
  // East Asia
  [39.9, 116.4, 3.5, 1.0], // Beijing
  [31.2, 121.5, 3.8, 1.0], // Shanghai
  [22.3, 114.2, 3.0, 1.0], // Hong Kong / PRD
  [35.7, 139.7, 3.0, 1.0], // Tokyo
  [37.6, 127.0, 2.4, 0.95], // Seoul
  // Americas
  [40.7, -74.0, 4.0, 1.0], // US East Coast
  [41.9, -87.6, 3.4, 0.88], // Chicago
  [34.0, -118.2, 3.2, 0.95], // LA
  [29.8, -95.4, 3.0, 0.85], // Texas
  [19.4, -99.1, 2.6, 0.85], // Mexico City
  [-23.5, -46.6, 2.8, 0.88], // Sao Paulo
  [-34.6, -58.4, 2.2, 0.8], // Buenos Aires
  // SE Asia / Australia / Africa
  [1.3, 103.8, 2.0, 0.9], // Singapore
  [13.8, 100.5, 2.4, 0.8], // Bangkok
  [-6.2, 106.8, 2.5, 0.85], // Jakarta
  [-33.9, 151.2, 2.2, 0.8], // Sydney
  [-26.2, 28.0, 2.2, 0.8], // Johannesburg
  [6.5, 3.4, 2.0, 0.78], // Lagos
];

interface EarthTextures {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  emissive: THREE.CanvasTexture;
  clouds: THREE.CanvasTexture;
}

/**
 * High-resolution procedural satellite Earth textures built strictly from
 * bundled world-atlas TopoJSON geometry (zero external network requests).
 */
function buildHyperRealEarthTextures(): EarthTextures {
  const width = 2048;
  const height = 1024;

  // 1) Crisp land mask from bundled world-atlas TopoJSON
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = width;
  maskCanvas.height = height;
  const mctx = maskCanvas.getContext('2d')!;
  mctx.fillStyle = '#000000';
  mctx.fillRect(0, 0, width, height);

  const topology = countriesAtlas as unknown as Topology<{
    countries: GeometryCollection;
  }>;
  const geo = feature(topology, topology.objects.countries);

  const traceRing = (ctx: CanvasRenderingContext2D, ring: number[][]) => {
    ring.forEach(([lng, lat], i) => {
      const x = ((lng + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
  };

  mctx.fillStyle = '#ffffff';
  geo.features.forEach((f) => {
    const geom = f.geometry;
    if (!geom) return;
    mctx.beginPath();
    if (geom.type === 'Polygon') {
      geom.coordinates.forEach((ring) => traceRing(mctx, ring));
    } else if (geom.type === 'MultiPolygon') {
      geom.coordinates.forEach((poly) =>
        poly.forEach((ring) => traceRing(mctx, ring))
      );
    }
    mctx.fill();
  });

  // 2) Multi-stage coastal shelf for realistic turquoise reefs & bathymetry
  const shelfCanvas = document.createElement('canvas');
  shelfCanvas.width = width;
  shelfCanvas.height = height;
  const sctx = shelfCanvas.getContext('2d')!;
  sctx.filter = 'blur(18px)';
  sctx.drawImage(maskCanvas, 0, 0);
  sctx.filter = 'blur(6px)';
  sctx.globalAlpha = 0.65;
  sctx.drawImage(maskCanvas, 0, 0);
  sctx.filter = 'none';
  sctx.globalAlpha = 1;

  // 3) Create Albedo, Bump/Elevation, and Roughness maps
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const actx = albedoCanvas.getContext('2d')!;
  const albedoImg = actx.createImageData(width, height);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bctx = bumpCanvas.getContext('2d')!;
  const bumpImg = bctx.createImageData(width, height);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rctx = roughCanvas.getContext('2d')!;
  const roughImg = rctx.createImageData(width, height);

  const maskData = mctx.getImageData(0, 0, width, height).data;
  const shelfData = sctx.getImageData(0, 0, width, height).data;

  for (let y = 0; y < height; y++) {
    const lat = 90 - (y / height) * 180;
    const absLat = Math.abs(lat);

    for (let x = 0; x < width; x++) {
      const lng = (x / width) * 360 - 180;
      const idx = (y * width + x) * 4;
      const isLand = maskData[idx] > 110;
      const shelf = shelfData[idx] / 255;

      const angle = (x / width) * Math.PI * 2;
      const nx = Math.cos(angle) * 2.8 + 6.0;
      const nz = Math.sin(angle) * 2.8 + 6.0;
      const ny = (y / height) * 5.6;
      const n = fbm(nx + ny * 0.22, nz + ny * 0.85, 5);
      const detail = fbm(nx * 3.8, nz * 3.8 + ny * 2.9, 4);
      const fine = valueNoise(nx * 14.0 + ny * 3.0, nz * 14.0);

      if (!isLand) {
        // NASA Blue Marble abyssal sapphire -> turquoise reefs -> gentle shallow surf
        const coastal = Math.pow(Math.min(1, shelf * 1.5), 1.9);
        const deepRidge = Math.pow(n, 1.4);
        const abyss = Math.max(0, 1 - coastal);

        let r = (5 + deepRidge * 7) * abyss + (20 + fine * 14) * coastal;
        let g = (26 + deepRidge * 20) * abyss + (126 + detail * 28) * coastal;
        let b = (82 + deepRidge * 30) * abyss + (186 + detail * 28) * coastal;

        // Subtle mid-ocean current variation
        r += (detail - 0.5) * 6;
        g += (detail - 0.5) * 12;
        b += (detail - 0.5) * 14;

        // Polar sea ice drift
        const polarMix = Math.max(0, Math.min(1, (absLat - 72) / 12));
        if (polarMix > 0.22 && n > 0.42) {
          const ice = Math.min(1, (polarMix - 0.22) * 1.85);
          r = r * (1 - ice) + 220 * ice;
          g = g * (1 - ice) + 232 * ice;
          b = b * (1 - ice) + 244 * ice;
        }

        albedoImg.data[idx] = Math.min(255, Math.max(0, r));
        albedoImg.data[idx + 1] = Math.min(255, Math.max(0, g));
        albedoImg.data[idx + 2] = Math.min(255, Math.max(0, b));
        albedoImg.data[idx + 3] = 255;

        bumpImg.data[idx] = 16;
        bumpImg.data[idx + 1] = 16;
        bumpImg.data[idx + 2] = 16;
        bumpImg.data[idx + 3] = 255;

        // Crisp glossy ocean specular glint
        const oRough = 48 + detail * 30 + fine * 12;
        roughImg.data[idx] = oRough;
        roughImg.data[idx + 1] = oRough;
        roughImg.data[idx + 2] = oRough;
        roughImg.data[idx + 3] = 255;
      } else {
        // Rich satellite continent biomes with micro-relief grain
        let r = 38 + n * 42 + detail * 18 + (fine - 0.5) * 14;
        let g = 86 + n * 52 + detail * 20 + (fine - 0.5) * 12;
        let b = 34 + n * 24 + detail * 12;

        // Tropical deep emerald rainforests (Amazon, Congo, SE Asia)
        if (absLat < 17) {
          const trop = Math.pow(1 - absLat / 17, 1.15);
          r = r * (1 - trop * 0.68) + (18 + detail * 20) * (trop * 0.68);
          g = g * (1 - trop * 0.68) + (74 + n * 34) * (trop * 0.68);
          b = b * (1 - trop * 0.68) + (24 + detail * 12) * (trop * 0.68);
        }

        // Subtropical savanna / Mediterranean warm olive tint
        if (absLat > 16 && absLat < 38) {
          const sav = Math.sin(((absLat - 16) / 22) * Math.PI) * 0.35;
          r = r * (1 - sav) + (110 + n * 30) * sav;
          g = g * (1 - sav) + (116 + n * 24) * sav;
          b = b * (1 - sav) + (62 + n * 16) * sav;
        }

        // Major desert belts with dune striations
        const inSaharaArabia = lat > 11 && lat < 33 && lng > -18 && lng < 60;
        const inTharIran = lat > 23 && lat < 32 && lng > 50 && lng < 73;
        const inCentralAsia = lat > 35 && lat < 48 && lng > 52 && lng < 104;
        const inAustralia = lat < -16 && lat > -32 && lng > 114 && lng < 146;
        const inSWUSA = lat > 20 && lat < 38 && lng > -118 && lng < -99;
        const inNamib = lat < -17 && lat > -30 && lng > 12 && lng < 24;

        let arid = 0;
        if (inSaharaArabia) arid = 0.96;
        else if (inTharIran) arid = 0.74;
        else if (inAustralia) arid = 0.82;
        else if (inCentralAsia) arid = 0.62;
        else if (inSWUSA || inNamib) arid = 0.58;

        if (arid > 0) {
          const dMix = Math.min(1, arid * (0.68 + n * 0.44));
          const dune = Math.sin(nx * 24 + detail * 6) * 6;
          const dr = (inAustralia ? 186 : 182) + n * 36 + detail * 14 + dune;
          const dg = (inAustralia ? 124 : 150) + n * 30 + detail * 10 + dune * 0.7;
          const db = (inAustralia ? 82 : 102) + n * 22 + detail * 8;
          r = r * (1 - dMix) + dr * dMix;
          g = g * (1 - dMix) + dg * dMix;
          b = b * (1 - dMix) + db * dMix;
        }

        // Mountain relief (Himalayas, Karakoram, Alps, Andes, Rockies)
        const inHimalayas = lat > 27 && lat < 38 && lng > 68 && lng < 102;
        const inAndes = lat < 10 && lat > -52 && lng > -78 && lng < -66;
        const inRockies = lat > 30 && lat < 60 && lng > -128 && lng < -104;
        const inAlps = lat > 44 && lat < 48 && lng > 5 && lng < 16;

        let mountain = 0;
        if (inHimalayas) mountain = 0.98;
        else if (inAndes) mountain = 0.76;
        else if (inRockies || inAlps) mountain = 0.68;

        const elev = Math.min(
          1,
          Math.max(0, 0.2 + n * 0.44 + mountain * (0.48 + detail * 0.48) + (fine - 0.5) * 0.1)
        );

        if (mountain > 0 && detail > 0.42) {
          const rockMix = Math.min(1, (detail - 0.42) * 2.2 * mountain);
          const isSnowPeak = detail > 0.61 && (inHimalayas || inAlps || inAndes);
          const peakR = isSnowPeak ? 236 : 118 + fine * 28;
          const peakG = isSnowPeak ? 241 : 110 + fine * 24;
          const peakB = isSnowPeak ? 248 : 104 + fine * 22;
          r = r * (1 - rockMix) + peakR * rockMix;
          g = g * (1 - rockMix) + peakG * rockMix;
          b = b * (1 - rockMix) + peakB * rockMix;
        }

        // Boreal tundra & polar snow caps
        const inGreenland = lat > 59 && lng > -72 && lng < -12;
        if (absLat > 62 || inGreenland) {
          const snowMix = inGreenland
            ? Math.min(1, 0.88 + n * 0.12)
            : Math.min(1, (absLat - 62) / 10 + n * 0.18);
          r = r * (1 - snowMix) + 230 * snowMix;
          g = g * (1 - snowMix) + 238 * snowMix;
          b = b * (1 - snowMix) + 247 * snowMix;
        }

        albedoImg.data[idx] = Math.min(255, Math.max(0, r));
        albedoImg.data[idx + 1] = Math.min(255, Math.max(0, g));
        albedoImg.data[idx + 2] = Math.min(255, Math.max(0, b));
        albedoImg.data[idx + 3] = 255;

        const bumpVal = Math.floor(68 + elev * 187);
        bumpImg.data[idx] = bumpVal;
        bumpImg.data[idx + 1] = bumpVal;
        bumpImg.data[idx + 2] = bumpVal;
        bumpImg.data[idx + 3] = 255;

        // Matte terrain vs slightly reflective polar ice
        const lRough = absLat > 68 ? 168 + detail * 28 : 218 + detail * 28;
        roughImg.data[idx] = lRough;
        roughImg.data[idx + 1] = lRough;
        roughImg.data[idx + 2] = lRough;
        roughImg.data[idx + 3] = 255;
      }
    }
  }

  actx.putImageData(albedoImg, 0, 0);
  bctx.putImageData(bumpImg, 0, 0);
  rctx.putImageData(roughImg, 0, 0);

  // Subtle refined country borders
  actx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  actx.lineWidth = 0.7;
  geo.features.forEach((f) => {
    const geom = f.geometry;
    if (!geom) return;
    actx.beginPath();
    if (geom.type === 'Polygon') {
      geom.coordinates.forEach((ring) => traceRing(actx, ring));
    } else if (geom.type === 'MultiPolygon') {
      geom.coordinates.forEach((poly) =>
        poly.forEach((ring) => traceRing(actx, ring))
      );
    }
    actx.stroke();
  });

  // 4) Warm golden night-side city lights map (rendered ONLY on dark side via shader!)
  const emissiveCanvas = document.createElement('canvas');
  emissiveCanvas.width = 1024;
  emissiveCanvas.height = 512;
  const ectx = emissiveCanvas.getContext('2d')!;
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, 1024, 512);

  CITY_CLUSTERS.forEach(([lat, lng, spread, intensity]) => {
    const cx = ((lng + 180) / 360) * 1024;
    const cy = ((90 - lat) / 180) * 512;
    const rad = spread * 5.2;
    const grad = ectx.createRadialGradient(cx, cy, 0.4, cx, cy, rad);
    grad.addColorStop(0, `rgba(255, 224, 150, ${0.95 * intensity})`);
    grad.addColorStop(0.38, `rgba(255, 166, 66, ${0.42 * intensity})`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ectx.fillStyle = grad;
    ectx.beginPath();
    ectx.arc(cx, cy, rad, 0, Math.PI * 2);
    ectx.fill();

    // Fine metropolitan light network pinpoints
    for (let i = 0; i < 22; i++) {
      const rx = cx + (hash2(lat + i * 1.3, lng) - 0.5) * rad * 1.5;
      const ry = cy + (hash2(lng, lat + i * 2.1) - 0.5) * rad * 1.15;
      ectx.fillStyle = `rgba(255, 238, 186, ${0.85 * intensity})`;
      ectx.fillRect(rx, ry, 1.3, 1.3);
    }
  });

  // 5) Multi-layered swirling cyclonic white cloud deck
  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = 1536;
  cloudCanvas.height = 768;
  const cctx = cloudCanvas.getContext('2d')!;
  const cloudImg = cctx.createImageData(1536, 768);

  for (let y = 0; y < 768; y++) {
    const lat = 90 - (y / 768) * 180;
    // Slight realistic boost around equatorial ITCZ & mid-latitude storm belts
    const beltBoost =
      Math.exp(-Math.pow(lat / 14, 2)) * 0.045 +
      Math.exp(-Math.pow((Math.abs(lat) - 48) / 14, 2)) * 0.05;

    for (let x = 0; x < 1536; x++) {
      const idx = (y * 1536 + x) * 4;
      const angle = (x / 1536) * Math.PI * 2;
      const cx = Math.cos(angle) * 3.1 + 11.0;
      const cz = Math.sin(angle) * 3.1 + 11.0;
      const cy = (y / 768) * 6.2;
      const warp = fbm(cx * 0.95, cz * 0.95 + cy * 0.6, 3);
      const n = fbm(cx + warp * 1.5 + cy * 0.32, cz - warp * 1.25 - cy * 0.42, 5);
      const wispy = valueNoise(cx * 9.0, cz * 9.0 + cy * 5.0);
      const alpha = Math.max(
        0,
        Math.min(1, (n + beltBoost - 0.545) * 3.55 * (0.72 + wispy * 0.4))
      );
      cloudImg.data[idx] = 248;
      cloudImg.data[idx + 1] = 251;
      cloudImg.data[idx + 2] = 255;
      cloudImg.data[idx + 3] = Math.floor(alpha * 195);
    }
  }
  cctx.putImageData(cloudImg, 0, 0);

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = THREE.RepeatWrapping;
  albedo.wrapT = THREE.ClampToEdgeWrapping;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.ClampToEdgeWrapping;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.wrapS = THREE.RepeatWrapping;
  roughness.wrapT = THREE.ClampToEdgeWrapping;

  const emissive = new THREE.CanvasTexture(emissiveCanvas);
  emissive.colorSpace = THREE.SRGBColorSpace;
  emissive.wrapS = THREE.RepeatWrapping;
  emissive.wrapT = THREE.ClampToEdgeWrapping;

  const clouds = new THREE.CanvasTexture(cloudCanvas);
  clouds.colorSpace = THREE.SRGBColorSpace;
  clouds.wrapS = THREE.RepeatWrapping;
  clouds.wrapT = THREE.ClampToEdgeWrapping;

  return { albedo, bump, roughness, emissive, clouds };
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
    camera.position.set(0, 0.22, 4.1);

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
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Rich deep-space starfield with natural warm/cool spectral tints
    const starCount = 520;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 7.5 + Math.random() * 16;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);

      const tint = Math.random();
      if (tint > 0.8) {
        starColors[i * 3] = 0.76;
        starColors[i * 3 + 1] = 0.87;
        starColors[i * 3 + 2] = 1.0;
      } else if (tint < 0.14) {
        starColors[i * 3] = 1.0;
        starColors[i * 3 + 1] = 0.9;
        starColors[i * 3 + 2] = 0.74;
      } else {
        starColors[i * 3] = 0.95;
        starColors[i * 3 + 1] = 0.96;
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
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Orbital sunlight + subtle cool earthshine fill
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x030816, 0.34);
    scene.add(hemiLight);

    const sunDir = new THREE.Vector3(4.8, 2.0, 3.6).normalize();
    const sunLight = new THREE.DirectionalLight(0xfffaf0, 3.25);
    sunLight.position.copy(sunDir).multiplyScalar(6.5);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.75);
    rimLight.position.set(-5.0, 1.4, -3.2);
    scene.add(rimLight);

    // Earth Assembly (realistic ~23.4° tilt aesthetic)
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = 0.16;
    scene.add(tiltGroup);

    const globeGroup = new THREE.Group();
    tiltGroup.add(globeGroup);

    // Start focused on South Asia / Pakistan
    globeGroup.rotation.y = -((PERSONAL_INFO.location.lng + 90) * Math.PI) / 180;
    globeGroup.rotation.x = 0.28;

    const radius = 1.26;
    const textures = buildHyperRealEarthTextures();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    textures.albedo.anisotropy = maxAniso;
    textures.bump.anisotropy = maxAniso;
    textures.roughness.anisotropy = maxAniso;
    textures.clouds.anisotropy = maxAniso;

    const earthGeo = new THREE.SphereGeometry(radius, 80, 60);
    const earthMat = new THREE.MeshStandardMaterial({
      map: textures.albedo,
      bumpMap: textures.bump,
      bumpScale: 0.048,
      roughnessMap: textures.roughness,
      roughness: 1.0,
      metalness: 0.1,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // True night-side-only city lights + twilight golden terminator band
    const nightGeo = new THREE.SphereGeometry(radius * 1.003, 64, 48);
    const nightMat = new THREE.ShaderMaterial({
      uniforms: {
        uNightMap: { value: textures.emissive },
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
        uniform sampler2D uNightMap;
        uniform vec3 uSunDir;
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        void main() {
          float sunDot = dot(normalize(vWorldNormal), normalize(uSunDir));
          // City lights fade in strictly across the dark hemisphere
          float nightMask = smoothstep(0.12, -0.28, sunDot);
          vec3 lights = texture2D(uNightMap, vUv).rgb * nightMask * 1.55;
          // Soft warm sunset glow right along the day-night terminator
          float twilight = exp(-pow(sunDot * 5.2, 2.0)) * 0.22;
          vec3 sunset = vec3(1.0, 0.45, 0.16) * twilight;
          gl_FragColor = vec4(lights + sunset, max(max(lights.r, lights.g), twilight));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nightMesh = new THREE.Mesh(nightGeo, nightMat);
    nightMesh.renderOrder = 1;
    globeGroup.add(nightMesh);

    // Subtle cloud drop-shadow layer just under clouds for orbital altitude depth
    const cloudShadowGeo = new THREE.SphereGeometry(radius * 1.007, 56, 40);
    const cloudShadowMat = new THREE.MeshBasicMaterial({
      map: textures.clouds,
      color: 0x020612,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const cloudShadowMesh = new THREE.Mesh(cloudShadowGeo, cloudShadowMat);
    cloudShadowMesh.rotation.y = 0.014;
    cloudShadowMesh.rotation.x = -0.008;
    cloudShadowMesh.renderOrder = 2;
    globeGroup.add(cloudShadowMesh);

    // Inner atmospheric Rayleigh limb haze (brighter on sunlit hemisphere)
    const innerAtmosGeo = new THREE.SphereGeometry(radius * 1.009, 64, 48);
    const innerAtmosMat = new THREE.ShaderMaterial({
      uniforms: {
        uSunDir: { value: sunDir.clone() },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vWorldNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uSunDir;
        varying vec3 vNormal;
        varying vec3 vWorldNormal;
        varying vec3 vViewPos;
        void main() {
          float fresnel = pow(1.0 - max(dot(vNormal, normalize(vViewPos)), 0.0), 3.1);
          float daySide = smoothstep(-0.35, 0.45, dot(normalize(vWorldNormal), normalize(uSunDir)));
          vec3 skyColor = mix(vec3(0.08, 0.25, 0.65), vec3(0.32, 0.72, 1.0), daySide);
          gl_FragColor = vec4(skyColor, fresnel * (0.28 + 0.58 * daySide));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const innerAtmosMesh = new THREE.Mesh(innerAtmosGeo, innerAtmosMat);
    innerAtmosMesh.renderOrder = 3;
    globeGroup.add(innerAtmosMesh);

    // Floating wispy cloud deck slightly above surface
    const cloudGeo = new THREE.SphereGeometry(radius * 1.02, 60, 44);
    const cloudMat = new THREE.MeshStandardMaterial({
      map: textures.clouds,
      transparent: true,
      opacity: 0.84,
      depthWrite: false,
      roughness: 0.94,
      metalness: 0.0,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    cloudMesh.renderOrder = 4;
    globeGroup.add(cloudMesh);

    // Outer directional atmospheric halo (ISS orbital blue rim glow)
    const outerAtmosGeo = new THREE.SphereGeometry(radius * 1.135, 56, 42);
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
          float rim = pow(max(0.0, 0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.1);
          float sunSide = smoothstep(-0.45, 0.55, dot(normalize(vWorldNormal), normalize(uSunDir)));
          vec3 atmosCol = mix(vec3(0.08, 0.28, 0.72), vec3(0.28, 0.68, 1.0), sunSide);
          gl_FragColor = vec4(atmosCol, 1.0) * rim * (0.55 + 1.05 * sunSide);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const outerAtmosMesh = new THREE.Mesh(outerAtmosGeo, outerAtmosMat);
    globeGroup.add(outerAtmosMesh);

    // Precision metallic + ruby location pin at Jhelum, Pakistan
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

    const stemGeo = new THREE.CylinderGeometry(0.011, 0.004, 0.18, 12);
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.82,
      roughness: 0.2,
    });
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.y = 0.09;
    pinAnchor.add(stem);

    const headGeo = new THREE.SphereGeometry(0.045, 18, 18);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 0.85,
      roughness: 0.18,
      metalness: 0.25,
    });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 0.19;
    pinAnchor.add(head);

    const ringGeo = new THREE.RingGeometry(0.052, 0.082, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfca5a5,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const surfaceRing = new THREE.Mesh(ringGeo, ringMat);
    surfaceRing.rotation.x = -Math.PI / 2;
    surfaceRing.position.y = 0.014;
    pinAnchor.add(surfaceRing);

    globeGroup.add(pinAnchor);

    // Drag-to-rotate with silky exponential damping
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

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick(now: number) {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDragging) {
        if (!prefersReduced) {
          globeGroup.rotation.y += dt * 0.13 + velX;
          cloudMesh.rotation.y += dt * 0.045;
          cloudShadowMesh.rotation.y += dt * 0.045;
          stars.rotation.y += dt * 0.008;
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

      if (isSoftwareGl) {
        afterDraw(() => tick(performance.now()));
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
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
      nightGeo.dispose();
      nightMat.dispose();
      cloudShadowGeo.dispose();
      cloudShadowMat.dispose();
      innerAtmosGeo.dispose();
      innerAtmosMat.dispose();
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
      textures.albedo.dispose();
      textures.bump.dispose();
      textures.roughness.dispose();
      textures.emissive.dispose();
      textures.clouds.dispose();
      envTex.dispose();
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
      aria-label="Interactive realistic 3D Earth with ocean reflections, mountain relief, clouds, atmosphere, and Jhelum Pakistan marker"
      role="img"
    />
  );
}
