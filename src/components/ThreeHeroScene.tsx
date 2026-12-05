import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ThreeHeroSceneProps {
  ariaLabel: string;
  fallbackCaption: string;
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
    grad.addColorStop(0.35, 'rgba(84, 214, 232, 0.75)');
    grad.addColorStop(0.7, 'rgba(139, 92, 246, 0.25)');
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

export function ThreeHeroScene({ ariaLabel, fallbackCaption }: ThreeHeroSceneProps) {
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

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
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
    const width = lastWidth;
    const height = lastHeight;
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1020, 0.045);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.1);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point + hemisphere studio rig
    const hemiLight = new THREE.HemisphereLight(0x54d6e8, 0x0b1020, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf5f7fc, 2.0);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const violetRim = new THREE.PointLight(0x8b5cf6, 12, 16, 1.6);
    violetRim.position.set(-3.4, 2.2, -2.2);
    scene.add(violetRim);

    const cyanFill = new THREE.PointLight(0x54d6e8, 10, 16, 1.6);
    cyanFill.position.set(3.2, -2.2, 2.5);
    scene.add(cyanFill);

    // Track disposables cleanly
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const sculptGroup = new THREE.Group();
    scene.add(sculptGroup);

    // 1. Optical glass faceted icosahedron shell
    const shellGeo = new THREE.IcosahedronGeometry(1.16, 0);
    geometries.push(shellGeo);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xb7a1ff,
      metalness: 0.05,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 1,
      ior: 1.55,
      thickness: 1.35,
      attenuationColor: new THREE.Color(0x8b5cf6),
      attenuationDistance: 2.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      depthWrite: false,
    });
    materials.push(shellMat);
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    shellMesh.renderOrder = 2;
    sculptGroup.add(shellMesh);

    // 2. Precision wireframe cage (EdgesGeometry)
    const cageSourceGeo = new THREE.IcosahedronGeometry(1.25, 1);
    const cageGeo = new THREE.EdgesGeometry(cageSourceGeo, 12);
    cageSourceGeo.dispose();
    geometries.push(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x54d6e8,
      transparent: true,
      opacity: 0.36,
    });
    materials.push(cageMat);
    const cageLines = new THREE.LineSegments(cageGeo, cageMat);
    sculptGroup.add(cageLines);

    // 3. Inner luminous energy octahedron core
    const coreGeo = new THREE.OctahedronGeometry(0.56, 0);
    geometries.push(coreGeo);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xb7a1ff,
      emissive: 0x8b5cf6,
      emissiveIntensity: 1.15,
      metalness: 0.3,
      roughness: 0.22,
    });
    materials.push(coreMat);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 1;
    sculptGroup.add(coreMesh);

    // 4-6. Three tilted precision orbital rings + satellite nodes
    const orbitConfigs = [
      {
        radius: 1.66,
        tube: 0.022,
        color: 0x54d6e8,
        emissive: 0x164e63,
        roughness: 0.2,
        metalness: 0.88,
        tiltX: Math.PI * 0.36,
        tiltY: Math.PI * 0.14,
        speed: 0.34,
        nodeSize: 0.095,
        nodeColor: 0x54d6e8,
      },
      {
        radius: 1.98,
        tube: 0.017,
        color: 0x8b5cf6,
        emissive: 0x3b0764,
        roughness: 0.38,
        metalness: 0.82,
        tiltX: -Math.PI * 0.28,
        tiltY: Math.PI * 0.42,
        speed: -0.25,
        nodeSize: 0.085,
        nodeColor: 0xb7a1ff,
      },
      {
        radius: 2.3,
        tube: 0.014,
        color: 0xcbd5e1,
        emissive: 0x0f172a,
        roughness: 0.48,
        metalness: 0.9,
        tiltX: Math.PI * 0.14,
        tiltY: -Math.PI * 0.35,
        speed: 0.19,
        nodeSize: 0.075,
        nodeColor: 0xf5f7fc,
      },
    ];

    const orbitSpinGroups: { group: THREE.Group; speed: number }[] = [];

    orbitConfigs.forEach((cfg, idx) => {
      const tiltContainer = new THREE.Group();
      tiltContainer.rotation.set(cfg.tiltX, cfg.tiltY, 0);

      const spinGroup = new THREE.Group();
      tiltContainer.add(spinGroup);

      const ringGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 18, 96);
      geometries.push(ringGeo);
      const ringMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.emissive,
        emissiveIntensity: 0.45,
        metalness: cfg.metalness,
        roughness: cfg.roughness,
      });
      materials.push(ringMat);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      spinGroup.add(ringMesh);

      const nodeGeo =
        idx % 2 === 0
          ? new THREE.OctahedronGeometry(cfg.nodeSize, 0)
          : new THREE.SphereGeometry(cfg.nodeSize, 16, 16);
      geometries.push(nodeGeo);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: cfg.nodeColor,
        emissive: cfg.nodeColor,
        emissiveIntensity: 0.9,
        metalness: 0.2,
        roughness: 0.2,
      });
      materials.push(nodeMat);

      const nodeA = new THREE.Mesh(nodeGeo, nodeMat);
      nodeA.position.set(cfg.radius, 0, 0);
      spinGroup.add(nodeA);

      const nodeB = new THREE.Mesh(nodeGeo, nodeMat);
      nodeB.position.set(-cfg.radius * 0.5, cfg.radius * 0.866, 0);
      nodeB.scale.setScalar(0.7);
      spinGroup.add(nodeB);

      sculptGroup.add(tiltContainer);
      orbitSpinGroups.push({ group: spinGroup, speed: cfg.speed });
    });

    // 6b. Orbiting translucent AI image / cinema canvas frames symbolizing visual & video generation
    const frameAnchors: {
      pivot: THREE.Group;
      card: THREE.Group;
      orbitSpeed: number;
      phase: number;
    }[] = [];
    const frameGeo = new THREE.PlaneGeometry(0.56, 0.42);
    const frameEdgeGeo = new THREE.EdgesGeometry(frameGeo);
    geometries.push(frameGeo, frameEdgeGeo);

    const frameConfigs = [
      { radius: 2.52, y: 0.52, speed: 0.22, angle: 0.3, border: 0x54d6e8 },
      { radius: 2.45, y: -0.48, speed: -0.18, angle: 1.9, border: 0xb7a1ff },
      { radius: 2.65, y: 0.18, speed: 0.16, angle: 3.5, border: 0x54d6e8 },
      { radius: 2.38, y: -0.18, speed: -0.21, angle: 5.0, border: 0x8b5cf6 },
    ];

    frameConfigs.forEach((fCfg, i) => {
      const pivot = new THREE.Group();
      pivot.rotation.y = fCfg.angle;

      const card = new THREE.Group();
      card.position.set(fCfg.radius, fCfg.y, 0);

      const fillMat = new THREE.MeshBasicMaterial({
        color: fCfg.border,
        transparent: true,
        opacity: 0.11,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const borderMat = new THREE.LineBasicMaterial({
        color: fCfg.border,
        transparent: true,
        opacity: 0.62,
      });
      materials.push(fillMat, borderMat);

      const plane = new THREE.Mesh(frameGeo, fillMat);
      const border = new THREE.LineSegments(frameEdgeGeo, borderMat);
      card.add(plane, border);
      pivot.add(card);
      sculptGroup.add(pivot);

      frameAnchors.push({
        pivot,
        card,
        orbitSpeed: fCfg.speed,
        phase: i * 1.4,
      });
    });

    // 7. Particle constellation scaled by viewport
    const viewportWidth = window.innerWidth;
    const particleCount =
      viewportWidth >= 1024 ? 220 : viewportWidth >= 640 ? 110 : 60;

    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cViolet = new THREE.Color(0x8b5cf6);
    const cCyan = new THREE.Color(0x54d6e8);
    const cWhite = new THREE.Color(0xf5f7fc);
    const tempColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) * 0.75;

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
      opacity: 0.85,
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

    // Pointer parallax targets (desktop only)
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || window.innerWidth < 1024) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetPointerX = THREE.MathUtils.clamp(nx, -1, 1);
      targetPointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // ResizeObserver for crisp layout integrity without synchronous layout feedback loops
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

    // WebGL context loss/restore safety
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

    // Animation loop with Software WebGL pacing + reduced-motion compliance
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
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
      currentPointerX = THREE.MathUtils.damp(
        currentPointerX,
        targetPointerX,
        3.5,
        delta,
      );
      currentPointerY = THREE.MathUtils.damp(
        currentPointerY,
        targetPointerY,
        3.5,
        delta,
      );

      // Gentle hover + parallax
      sculptGroup.position.y = Math.sin(elapsed * 0.75) * 0.12;
      sculptGroup.rotation.y = currentPointerX * 0.28 + elapsed * 0.1;
      sculptGroup.rotation.x = currentPointerY * 0.18 + Math.sin(elapsed * 0.4) * 0.06;

      shellMesh.rotation.y += delta * 0.18;
      shellMesh.rotation.z += delta * 0.09;

      cageLines.rotation.y -= delta * 0.12;
      cageLines.rotation.x += delta * 0.07;

      coreMesh.rotation.y -= delta * 0.35;
      coreMesh.rotation.z -= delta * 0.2;
      coreMat.emissiveIntensity = 1.05 + Math.sin(elapsed * 1.8) * 0.32;

      violetRim.position.x = -3.2 + Math.cos(elapsed * 0.6) * 0.8;
      cyanFill.position.y = -2.0 + Math.sin(elapsed * 0.7) * 0.7;

      for (let i = 0; i < orbitSpinGroups.length; i++) {
        orbitSpinGroups[i].group.rotation.z += delta * orbitSpinGroups[i].speed;
      }

      for (let i = 0; i < frameAnchors.length; i++) {
        const fa = frameAnchors[i];
        fa.pivot.rotation.y += delta * fa.orbitSpeed;
        fa.card.position.y += Math.sin(elapsed * 1.3 + fa.phase) * 0.0018;
        fa.card.lookAt(camera.position);
      }

      particleField.rotation.y = elapsed * 0.04 + currentPointerX * 0.08;
      particleField.rotation.x = currentPointerY * 0.06;
    }

    function tick() {
      if (disposed || contextLost) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        updateScene(delta, elapsed);
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      } else {
        clock.getDelta();
        tick();
      }
    };
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    // Initial draw / start
    if (prefersReducedMotion) {
      updateScene(0.016, 1.2);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeRafId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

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

  return (
    <div
      className="relative w-full h-[320px] sm:h-[400px] lg:h-[480px] flex items-center justify-center select-none overflow-hidden"
      role="img"
      aria-label={ariaLabel}
    >
      {/* Ambient atmospheric glow behind sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle at 48% 46%, rgba(139, 92, 246, 0.24) 0%, rgba(84, 214, 232, 0.14) 38%, rgba(11, 16, 32, 0) 72%)',
        }}
      />

      {fallbackActive ? (
        <Static3DFallback caption={fallbackCaption} />
      ) : (
        <div ref={mountRef} className="relative w-full h-full z-10" />
      )}
    </div>
  );
}

function Static3DFallback({ caption }: { caption: string }) {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-6">
      <svg
        viewBox="0 0 360 360"
        className="w-64 h-64 sm:w-80 sm:h-80"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B7A1FF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0B1020" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#54D6E8" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="180" r="140" fill="url(#coreGlow)" opacity="0.5" />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="48"
          transform="rotate(-24 180 180)"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="1.5"
          opacity="0.85"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="116"
          ry="42"
          transform="rotate(34 180 180)"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1.25"
          opacity="0.7"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="148"
          ry="56"
          transform="rotate(6 180 180)"
          fill="none"
          stroke="#AAB5C8"
          strokeWidth="1"
          opacity="0.45"
        />
        <polygon
          points="180,104 242,144 242,216 180,256 118,216 118,144"
          fill="#182338"
          fillOpacity="0.7"
          stroke="#54D6E8"
          strokeWidth="1.5"
        />
        <polygon
          points="180,136 214,180 180,224 146,180"
          fill="#8B5CF6"
          fillOpacity="0.55"
          stroke="#B7A1FF"
          strokeWidth="1.5"
        />
        <circle cx="292" cy="128" r="5" fill="#54D6E8" />
        <circle cx="88" cy="224" r="4" fill="#B7A1FF" />
      </svg>
      <span className="mt-2 text-xs text-[#AAB5C8] tracking-wide">{caption}</span>
    </div>
  );
}
