import {useEffect, useRef} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {DISHES} from '../data/dishes';

interface ThreeLaTavolaCanvasProps {
  activeIndex: number;
  cumulativeSteps: number;
  onSelectIndex: (index: number) => void;
  onFallback?: () => void;
}

// Module-scope reusable math helpers (zero per-frame GC)
const _pointer = new THREE.Vector2();

function createWoodGrainTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    ctx.fillStyle = '#7c4c23';
    ctx.fillRect(0, 0, size, size);

    // Concentric natural oak growth rings
    for (let r = 8; r < size * 0.72; r += 3) {
      const shade =
        Math.sin(r * 0.14) * 14 + Math.cos(r * 0.37) * 7;
      const red = Math.min(255, Math.max(0, 130 + shade));
      const green = Math.min(255, Math.max(0, 82 + shade * 0.65));
      const blue = Math.min(255, Math.max(0, 40 + shade * 0.35));
      ctx.strokeStyle = `rgb(${red | 0}, ${green | 0}, ${blue | 0})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Subtle radial specular highlight
    const grad = ctx.createRadialGradient(
      cx - 50,
      cy - 60,
      20,
      cx,
      cy,
      size * 0.52,
    );
    grad.addColorStop(0, 'rgba(255, 224, 180, 0.14)');
    grad.addColorStop(1, 'rgba(20, 10, 4, 0.22)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMedallionTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#b98945';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = '#4a2e10';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.44, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#2d1a07';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 38px "Barlow Condensed", sans-serif';
    ctx.fillText('VOLTA', size / 2, size / 2 - 12);
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('LA TAVOLA', size / 2, size / 2 + 22);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.12,
      size / 2,
      size / 2,
      size * 0.5,
    );
    grad.addColorStop(0, 'rgba(18, 10, 4, 0.55)');
    grad.addColorStop(0.65, 'rgba(18, 10, 4, 0.22)');
    grad.addColorStop(1, 'rgba(18, 10, 4, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function ThreeLaTavolaCanvas({
  activeIndex,
  cumulativeSteps,
  onSelectIndex,
  onFallback,
}: ThreeLaTavolaCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onSelectRef = useRef(onSelectIndex);
  const onFallbackRef = useRef(onFallback);
  const targetRotationRef = useRef(0);
  const activeIndexRef = useRef(activeIndex);
  const requestRenderRef = useRef<(() => void) | null>(null);

  onSelectRef.current = onSelectIndex;
  onFallbackRef.current = onFallback;

  useEffect(() => {
    const stepAngle = (Math.PI * 2) / DISHES.length;
    targetRotationRef.current = -cumulativeSteps * stepAngle;
    activeIndexRef.current = activeIndex;
    requestRenderRef.current?.();
  }, [activeIndex, cumulativeSteps]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL probe (used only for rendering cost)
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallbackRef.current?.();
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 6.4, 7.6);
    camera.lookAt(0, 0.15, 0);

    // Mandatory Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Three-point warm/cool balanced studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfff7ed, 0x3b2a1e, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff2dc, 2.2);
    keyLight.position.set(4.5, 9, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.95);
    rimLight.position.set(-5.5, 4.5, -5.5);
    scene.add(rimLight);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const disposables: Array<{dispose: () => void}> = [envTexture];

    // Grounded Contact Shadow
    const shadowTex = createContactShadowTexture();
    disposables.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(8.6, 8.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.46;
    scene.add(shadowPlane);
    disposables.push(shadowGeo, shadowMat);

    // Base Pedestal (stationary under turntable)
    const pedestalGeo = new THREE.CylinderGeometry(1.18, 1.38, 0.36, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x3a2210,
      roughness: 0.55,
      metalness: 0.15,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.28;
    pedestal.receiveShadow = true;
    scene.add(pedestal);
    disposables.push(pedestalGeo, pedestalMat);

    // Rotating Lazy-Susan Group
    const tableGroup = new THREE.Group();
    scene.add(tableGroup);

    const woodTex = createWoodGrainTexture();
    woodTex.anisotropy = maxAnisotropy;
    disposables.push(woodTex);

    const discGeo = new THREE.CylinderGeometry(3.38, 3.48, 0.22, 64);
    const discMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.42,
      metalness: 0.06,
    });
    const discMesh = new THREE.Mesh(discGeo, discMat);
    discMesh.receiveShadow = true;
    discMesh.castShadow = true;
    tableGroup.add(discMesh);
    disposables.push(discGeo, discMat);

    // Outer Brushed Brass Inlay Rim
    const brassRimGeo = new THREE.TorusGeometry(3.35, 0.055, 16, 72);
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc89a4b,
      roughness: 0.24,
      metalness: 0.88,
    });
    const brassRim = new THREE.Mesh(brassRimGeo, brassMat);
    brassRim.rotation.x = Math.PI / 2;
    brassRim.position.y = 0.09;
    tableGroup.add(brassRim);
    disposables.push(brassRimGeo, brassMat);

    // Center Brass Medallion
    const medallionTex = createMedallionTexture();
    medallionTex.anisotropy = maxAnisotropy;
    disposables.push(medallionTex);
    const medallionGeo = new THREE.CylinderGeometry(0.76, 0.78, 0.04, 48);
    const medallionMat = new THREE.MeshStandardMaterial({
      map: medallionTex,
      roughness: 0.28,
      metalness: 0.78,
    });
    const medallion = new THREE.Mesh(medallionGeo, medallionMat);
    medallion.position.y = 0.13;
    tableGroup.add(medallion);
    disposables.push(medallionGeo, medallionMat);

    // Shared LatheGeometry for Ceramic Pasta Bowls (composite multi-part bowls)
    const lathePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.46, 0.05),
      new THREE.Vector2(0.76, 0.28),
      new THREE.Vector2(0.84, 0.36),
      new THREE.Vector2(0.79, 0.38),
      new THREE.Vector2(0.68, 0.28),
      new THREE.Vector2(0.38, 0.09),
      new THREE.Vector2(0.0, 0.08),
    ];
    const bowlGeo = new THREE.LatheGeometry(lathePoints, 44);
    const pastaMoundGeo = new THREE.SphereGeometry(0.69, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.45);
    // Flatten mound slightly and normalize top UVs cleanly so overhead pasta photo maps inside bowl
    pastaMoundGeo.scale(1, 0.22, 1);
    const posAttr = pastaMoundGeo.attributes.position;
    const uvAttr = pastaMoundGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const pz = posAttr.getZ(i);
      uvAttr.setXY(i, 0.5 + (px / 0.69) * 0.34, 0.5 - (pz / 0.69) * 0.34);
    }
    uvAttr.needsUpdate = true;

    const hitGeo = new THREE.CylinderGeometry(0.92, 0.92, 0.55, 16);
    const hitMat = new THREE.MeshBasicMaterial({visible: false});
    disposables.push(bowlGeo, pastaMoundGeo, hitGeo, hitMat);

    const textureLoader = new THREE.TextureLoader();
    const bowlEntries: Array<{
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      index: number;
      currentScale: number;
      currentLift: number;
      rimMesh: THREE.Mesh;
    }> = [];

    const stepAngle = (Math.PI * 2) / DISHES.length;
    const bowlRadius = 2.18;

    DISHES.forEach((dish, idx) => {
      const angle = idx * stepAngle; // idx 0 sits at +Z (front camera focus)
      const bowlGroup = new THREE.Group();
      bowlGroup.position.set(
        Math.sin(angle) * bowlRadius,
        0.12,
        Math.cos(angle) * bowlRadius,
      );

      // Ceramic glaze differs subtly between warm stoneware & cream porcelain
      const isDarkStoneware =
        dish.id === 'carbonara' || dish.id === 'basil' || dish.id === 'tartufo';
      const ceramicMat = new THREE.MeshStandardMaterial({
        color: isDarkStoneware ? 0x3f3a34 : 0xe9e2d6,
        roughness: isDarkStoneware ? 0.58 : 0.26,
        metalness: 0.04,
      });
      const bowlMesh = new THREE.Mesh(bowlGeo, ceramicMat);
      bowlMesh.castShadow = true;
      bowlMesh.receiveShadow = true;
      bowlGroup.add(bowlMesh);

      // Subtle dish-tinted glaze rim ring
      const rimGeo = new THREE.TorusGeometry(0.815, 0.018, 12, 44);
      const rimMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(dish.theme.bg),
        roughness: 0.35,
        metalness: 0.1,
      });
      const rimMesh = new THREE.Mesh(rimGeo, rimMat);
      rimMesh.rotation.x = Math.PI / 2;
      rimMesh.position.y = 0.365;
      bowlGroup.add(rimMesh);

      // Pasta food photo surface texture inside bowl
      const pastaTex = textureLoader.load(dish.image, () => {
        requestRender();
      });
      pastaTex.colorSpace = THREE.SRGBColorSpace;
      pastaTex.anisotropy = maxAnisotropy;

      const pastaMat = new THREE.MeshStandardMaterial({
        map: pastaTex,
        roughness: 0.65,
        metalness: 0.02,
      });
      const pastaMesh = new THREE.Mesh(pastaMoundGeo, pastaMat);
      pastaMesh.position.y = 0.16;
      pastaMesh.receiveShadow = true;
      bowlGroup.add(pastaMesh);

      // Dedicated layer-1 proxy mesh for fast raycasting
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.y = 0.24;
      hitMesh.layers.set(1);
      hitMesh.userData.dishIndex = idx;
      bowlGroup.add(hitMesh);

      tableGroup.add(bowlGroup);
      bowlEntries.push({
        group: bowlGroup,
        hitMesh,
        index: idx,
        currentScale: idx === activeIndex ? 1.15 : 0.94,
        currentLift: idx === activeIndex ? 0.08 : 0,
        rimMesh,
      });
      disposables.push(ceramicMat, rimGeo, rimMat, pastaTex, pastaMat);
    });

    // Raycaster restricted to layer 1
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const hitTargets = bowlEntries.map((b) => b.hitMesh);

    let hoveredIdx = -1;
    let currentRotation = targetRotationRef.current;
    let pointerTiltX = 0;
    let pointerTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;

        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        // Smooth exponential damping toward selected bowl
        currentRotation = THREE.MathUtils.damp(
          currentRotation,
          targetRotationRef.current,
          7.5,
          dt,
        );
        tableGroup.rotation.y = currentRotation;

        currentTiltX = THREE.MathUtils.damp(currentTiltX, pointerTiltX, 5, dt);
        currentTiltY = THREE.MathUtils.damp(currentTiltY, pointerTiltY, 5, dt);
        camera.position.x = currentTiltX * 0.55;
        camera.position.y = 6.4 + currentTiltY * 0.35;
        camera.lookAt(0, 0.15, 0);

        let stillMoving =
          Math.abs(currentRotation - targetRotationRef.current) > 0.0008 ||
          Math.abs(currentTiltX - pointerTiltX) > 0.002 ||
          Math.abs(currentTiltY - pointerTiltY) > 0.002;

        // Keep each bowl upright & scale active/hovered bowl smoothly
        for (const entry of bowlEntries) {
          entry.group.rotation.y = -currentRotation;
          const isSelected = entry.index === activeIndexRef.current;
          const isHovered = entry.index === hoveredIdx;
          const targetScale = isSelected ? 1.16 : isHovered ? 1.03 : 0.94;
          const targetLift = isSelected ? 0.09 : isHovered ? 0.03 : 0;

          entry.currentScale = THREE.MathUtils.damp(
            entry.currentScale,
            targetScale,
            9,
            dt,
          );
          entry.currentLift = THREE.MathUtils.damp(
            entry.currentLift,
            targetLift,
            9,
            dt,
          );
          entry.group.scale.setScalar(entry.currentScale);
          entry.group.position.y = 0.12 + entry.currentLift;

          if (
            Math.abs(entry.currentScale - targetScale) > 0.001 ||
            Math.abs(entry.currentLift - targetLift) > 0.001
          ) {
            stillMoving = true;
          }
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || stillMoving) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    // Pointer interaction (throttled hover raycast + click to spin to bowl)
    let lastMoveCheck = 0;
    let dragStartX = 0;
    let isDragging = false;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerTiltX = _pointer.x;
      pointerTiltY = _pointer.y;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      updatePointer(e.clientX, e.clientY);
      if (now - lastMoveCheck < 45) {
        requestRender();
        return;
      }
      lastMoveCheck = now;

      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      const nextHovered =
        hits.length > 0 ? Number(hits[0].object.userData.dishIndex) : -1;
      if (nextHovered !== hoveredIdx) {
        hoveredIdx = nextHovered;
        renderer.domElement.style.cursor =
          hoveredIdx >= 0 ? 'pointer' : 'grab';
      }
      requestRender();
    };

    const onPointerDown = (e: PointerEvent) => {
      dragStartX = e.clientX;
      isDragging = true;
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - dragStartX;
      if (isDragging && Math.abs(dx) > 36) {
        // Swipe left/right spins the lazy susan cleanly
        const deltaIdx = dx > 0 ? -1 : 1;
        const nextIdx =
          (activeIndexRef.current + deltaIdx + DISHES.length) % DISHES.length;
        onSelectRef.current(nextIdx);
      } else {
        updatePointer(e.clientX, e.clientY);
        raycaster.setFromCamera(_pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0) {
          const picked = Number(hits[0].object.userData.dishIndex);
          onSelectRef.current(picked);
        }
      }
      isDragging = false;
    };

    const onPointerLeave = () => {
      hoveredIdx = -1;
      pointerTiltX = 0;
      pointerTiltY = 0;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      requestRender();
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      onFallbackRef.current?.();
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D La Tavola wooden turntable"
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
    />
  );
}
