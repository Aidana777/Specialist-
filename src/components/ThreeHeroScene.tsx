import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HeroSceneFallback } from './HeroSceneFallback';

interface ThreeHeroSceneProps {
  fallbackCaption?: string;
}

function createParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, 'rgba(245, 247, 252, 1)');
    grad.addColorStop(0.35, 'rgba(84, 214, 232, 0.8)');
    grad.addColorStop(0.7, 'rgba(139, 92, 246, 0.28)');
    grad.addColorStop(1, 'rgba(11, 16, 32, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function detectSoftwareGl(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl: isSoft };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export function ThreeHeroScene({ fallbackCaption }: ThreeHeroSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectSoftwareGl();
    if (!supported) {
      setFallbackActive(true);
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    const viewportWidth = window.innerWidth;
    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
    const maxDpr = isSoftwareGl ? 1 : isMobile || isTablet ? 1.5 : 2;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setClearColor(0x0b1020, 0);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    let lastWidth = Math.max(Math.round(container.clientWidth), 260);
    let lastHeight = Math.max(Math.round(container.clientHeight), 260);
    renderer.setSize(lastWidth, lastHeight, false);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1020, 0.042);

    const camera = new THREE.PerspectiveCamera(
      40,
      lastWidth / lastHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0.12, isMobile ? 7.8 : 7.1);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Balanced studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x54d6e8, 0x0b1020, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf5f7fc, 2.2);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const violetRim = new THREE.PointLight(0x8b5cf6, 13, 18, 1.5);
    violetRim.position.set(-3.4, 2.2, -2.0);
    scene.add(violetRim);

    const cyanFill = new THREE.PointLight(0x54d6e8, 11, 18, 1.5);
    cyanFill.position.set(3.2, -2.2, 2.6);
    scene.add(cyanFill);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const sculptGroup = new THREE.Group();
    scene.add(sculptGroup);

    const sphereSegments = isMobile ? 28 : 48;

    // 1. Primary central volumetric glass sphere
    const primaryGlassGeo = new THREE.SphereGeometry(
      1.18,
      sphereSegments,
      sphereSegments,
    );
    geometries.push(primaryGlassGeo);
    const primaryGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      metalness: 0.04,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 1,
      ior: 1.52,
      thickness: 1.6,
      attenuationColor: new THREE.Color(0x8b5cf6),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: isMobile ? 0 : 0.45,
      iridescenceIOR: 1.3,
      depthWrite: false,
    });
    materials.push(primaryGlassMat);
    const primarySphere = new THREE.Mesh(primaryGlassGeo, primaryGlassMat);
    primarySphere.renderOrder = 3;
    sculptGroup.add(primarySphere);

    // 2. Inner refracted glowing energy sphere inside central glass sphere
    const innerCoreGeo = new THREE.SphereGeometry(0.52, 28, 28);
    geometries.push(innerCoreGeo);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: 0xb7a1ff,
      emissive: 0x8b5cf6,
      emissiveIntensity: 1.35,
      metalness: 0.25,
      roughness: 0.18,
    });
    materials.push(innerCoreMat);
    const innerCoreSphere = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    innerCoreSphere.renderOrder = 1;
    sculptGroup.add(innerCoreSphere);

    // 3. Secondary inner cyan core halo sphere (translucent shell)
    const innerHaloGeo = new THREE.SphereGeometry(0.76, 28, 28);
    geometries.push(innerHaloGeo);
    const innerHaloMat = new THREE.MeshPhysicalMaterial({
      color: 0x54d6e8,
      emissive: 0x164e63,
      emissiveIntensity: 0.4,
      roughness: 0.14,
      metalness: 0.1,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    materials.push(innerHaloMat);
    const innerHaloSphere = new THREE.Mesh(innerHaloGeo, innerHaloMat);
    innerHaloSphere.renderOrder = 2;
    sculptGroup.add(innerHaloSphere);

    // 4. Shared orbital glass satellite sphere geometry & materials
    const satGlassMatCyan = new THREE.MeshPhysicalMaterial({
      color: 0x54d6e8,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 0.95,
      ior: 1.48,
      thickness: 0.65,
      attenuationColor: new THREE.Color(0x54d6e8),
      attenuationDistance: 1.2,
      clearcoat: 1.0,
    });
    materials.push(satGlassMatCyan);

    const satGlassMatViolet = new THREE.MeshPhysicalMaterial({
      color: 0xb7a1ff,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 0.95,
      ior: 1.5,
      thickness: 0.65,
      attenuationColor: new THREE.Color(0x8b5cf6),
      attenuationDistance: 1.2,
      clearcoat: 1.0,
    });
    materials.push(satGlassMatViolet);

    const glowDotMat = new THREE.MeshStandardMaterial({
      color: 0xf5f7fc,
      emissive: 0x54d6e8,
      emissiveIntensity: 1.4,
      roughness: 0.15,
    });
    materials.push(glowDotMat);

    // 5. Three thin precision orbital rings + volumetric glass satellite spheres
    const orbitConfigs = [
      {
        radius: 1.68,
        tube: 0.011,
        color: 0x54d6e8,
        emissive: 0x164e63,
        tiltX: Math.PI * 0.36,
        tiltY: Math.PI * 0.14,
        speed: 0.3,
        sphereRadius: 0.24,
        sphereMat: satGlassMatCyan,
        coreColor: 0x54d6e8,
      },
      {
        radius: 2.02,
        tube: 0.009,
        color: 0x8b5cf6,
        emissive: 0x3b0764,
        tiltX: -Math.PI * 0.27,
        tiltY: Math.PI * 0.42,
        speed: -0.22,
        sphereRadius: 0.2,
        sphereMat: satGlassMatViolet,
        coreColor: 0xb7a1ff,
      },
      {
        radius: 2.34,
        tube: 0.008,
        color: 0xcbd5e1,
        emissive: 0x0f172a,
        tiltX: Math.PI * 0.14,
        tiltY: -Math.PI * 0.34,
        speed: 0.16,
        sphereRadius: 0.15,
        sphereMat: satGlassMatCyan,
        coreColor: 0xf5f7fc,
      },
    ];

    const orbitSpinGroups: { group: THREE.Group; speed: number }[] = [];

    orbitConfigs.forEach((cfg) => {
      const tiltContainer = new THREE.Group();
      tiltContainer.rotation.set(cfg.tiltX, cfg.tiltY, 0);

      const spinGroup = new THREE.Group();
      tiltContainer.add(spinGroup);

      const ringGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 100);
      geometries.push(ringGeo);
      const ringMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.emissive,
        emissiveIntensity: 0.5,
        metalness: 0.88,
        roughness: 0.22,
      });
      materials.push(ringMat);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      spinGroup.add(ringMesh);

      // Orbital satellite volumetric glass sphere
      const satGeo = new THREE.SphereGeometry(cfg.sphereRadius, 24, 24);
      geometries.push(satGeo);
      const satSphere = new THREE.Mesh(satGeo, cfg.sphereMat);
      satSphere.position.set(cfg.radius, 0, 0);
      satSphere.renderOrder = 3;
      spinGroup.add(satSphere);

      // Luminous inner core inside satellite sphere
      const satCoreGeo = new THREE.SphereGeometry(cfg.sphereRadius * 0.4, 12, 12);
      geometries.push(satCoreGeo);
      const satCoreMat = new THREE.MeshStandardMaterial({
        color: cfg.coreColor,
        emissive: cfg.coreColor,
        emissiveIntensity: 1.5,
        roughness: 0.2,
      });
      materials.push(satCoreMat);
      const satCore = new THREE.Mesh(satCoreGeo, satCoreMat);
      satCore.position.set(cfg.radius, 0, 0);
      spinGroup.add(satCore);

      // Tiny opposite bright photon node
      const dotGeo = new THREE.SphereGeometry(0.055, 12, 12);
      geometries.push(dotGeo);
      const dotMesh = new THREE.Mesh(dotGeo, glowDotMat);
      dotMesh.position.set(-cfg.radius * 0.5, cfg.radius * 0.866, 0);
      spinGroup.add(dotMesh);

      sculptGroup.add(tiltContainer);
      orbitSpinGroups.push({ group: spinGroup, speed: cfg.speed });
    });

    // 6. Luminous particles adapted for desktop / tablet / mobile
    const particleCount = isMobile ? 44 : isTablet ? 90 : 180;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cViolet = new THREE.Color(0x8b5cf6);
    const cCyan = new THREE.Color(0x54d6e8);
    const cWhite = new THREE.Color(0xf5f7fc);
    const tempColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) * 0.78;

      const pick = i % 3;
      if (pick === 0) tempColor.copy(cCyan);
      else if (pick === 1) tempColor.copy(cViolet);
      else tempColor.copy(cWhite);

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometries.push(particlesGeo);

    const particleTex = createParticleTexture();
    particleTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    textures.push(particleTex);

    const particlesMat = new THREE.PointsMaterial({
      size: 0.11,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    materials.push(particlesMat);

    const particleField = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleField);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let resizeRafId = 0;
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(Math.round(entry.contentRect.width), 260);
      const nextH = Math.max(Math.round(entry.contentRect.height), 260);
      if (nextW === lastWidth && nextH === lastHeight) return;

      cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        if (disposed) return;
        lastWidth = nextW;
        lastHeight = nextH;
        camera.aspect = nextW / nextH;
        camera.position.z = nextW < 380 ? 8.0 : 7.1;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH, false);
        if (prefersReducedMotion) {
          renderer.render(scene, camera);
        }
      });
    });
    resizeObserver.observe(container);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setFallbackActive(true);
    };
    const onContextRestored = () => {
      contextLost = false;
      setFallbackActive(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let disposed = false;
    let inViewport = true;
    let tabVisible = !document.hidden;
    const clock = new THREE.Clock();

    function stopLoop() {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      frameId = 0;
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (
          disposed ||
          !inViewport ||
          !tabVisible ||
          contextLost ||
          prefersReducedMotion
        ) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(delta: number, elapsed: number) {
      sculptGroup.position.y = Math.sin(elapsed * 0.72) * 0.1;
      sculptGroup.rotation.y = elapsed * 0.09;
      sculptGroup.rotation.x = Math.sin(elapsed * 0.38) * 0.06;

      innerCoreSphere.scale.setScalar(1 + Math.sin(elapsed * 1.4) * 0.05);
      innerCoreMat.emissiveIntensity = 1.2 + Math.sin(elapsed * 1.4) * 0.22;
      innerHaloSphere.rotation.y -= delta * 0.2;

      violetRim.position.x = -3.2 + Math.cos(elapsed * 0.55) * 0.7;
      cyanFill.position.y = -2.0 + Math.sin(elapsed * 0.65) * 0.6;

      for (let i = 0; i < orbitSpinGroups.length; i++) {
        orbitSpinGroups[i].group.rotation.z += delta * orbitSpinGroups[i].speed;
      }

      particleField.rotation.y = elapsed * 0.035;
    }

    function tick() {
      if (disposed || contextLost || !inViewport || !tabVisible) {
        frameId = 0;
        return;
      }
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        updateScene(delta, elapsed);
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        frameId = 0;
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    function syncPlaybackState() {
      stopLoop();
      if (disposed || contextLost || !inViewport || !tabVisible) {
        return;
      }
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      } else {
        clock.getDelta();
        tick();
      }
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nextVisible = entry.isIntersecting;
        if (nextVisible !== inViewport) {
          inViewport = nextVisible;
          syncPlaybackState();
        }
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      const nextVisible = !document.hidden;
      if (nextVisible !== tabVisible) {
        tabVisible = nextVisible;
        syncPlaybackState();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      syncPlaybackState();
    };
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    if (prefersReducedMotion) {
      updateScene(0.016, 1.2);
      renderer.render(scene, camera);
    } else if (inViewport && tabVisible) {
      tick();
    }

    return () => {
      disposed = true;
      stopLoop();
      cancelAnimationFrame(resizeRafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        onContextRestored,
      );

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackActive) {
    return <HeroSceneFallback caption={fallbackCaption} />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full h-[240px] sm:h-[300px] lg:h-[360px] flex items-center justify-center select-none overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-4 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle at 48% 46%, rgba(139, 92, 246, 0.24) 0%, rgba(84, 214, 232, 0.14) 38%, rgba(11, 16, 32, 0) 72%)',
        }}
      />

      <div ref={mountRef} className="relative w-full h-full z-10 pointer-events-none" />
    </div>
  );
}
