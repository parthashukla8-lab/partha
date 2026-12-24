import * as THREE from 'three';

function latLonToVec3(lat, lon, radius) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Coarse continent rectangles/ellipses to evoke recognizable global landmass relief in gold dots
function isApproxLand(lat, lon) {
  // North America
  if (lat > 18 && lat < 70 && lon > -165 && lon < -55) {
    if (lat < 30 && lon < -120) return false;
    if (lat > 52 && lon > -90 && lon < -65 && (lat - 52) * 1.4 > -lon - 65) return false;
    if (lat < 26 && lon > -97 && lon < -81) return false;
    return true;
  }
  // Central America
  if (lat > 8 && lat <= 20 && lon > -92 && lon < -77) return true;
  // South America
  if (lat > -54 && lat <= 12 && lon > -81 && lon < -34) {
    const westEdge = lat > -15 ? -81 + (lat + 15) * 0.1 : -76 + (lat + 15) * -0.15;
    const eastEdge = lat > -8 ? -35 - (lat + 8) * 1.2 : -35 + (lat + 8) * 0.72;
    return lon > westEdge && lon < eastEdge;
  }
  // Greenland
  if (lat > 60 && lat < 83 && lon > -54 && lon < -18) return true;
  // Europe
  if (lat > 36 && lat < 70 && lon > -10 && lon < 40) {
    if (lat < 42 && lon < -9) return false;
    if (lat > 55 && lon < 5 && lat < 60 && lon > -2) return false;
    return true;
  }
  // Africa
  if (lat > -35 && lat <= 36 && lon > -17 && lon < 51) {
    if (lat > 10 && lon > 33 && lon < 43) return lat > 14;
    if (lat < 4 && lon < 9) return false;
    if (lat < -15 && lon > 35 && lon < 43) return false;
    if (lat < -15 && lon < 12) return false;
    return true;
  }
  // Middle East + Arabian Peninsula
  if (lat > 12 && lat < 42 && lon >= 34 && lon < 60) {
    if (lat < 22 && lon > 54) return true;
    return true;
  }
  // Asia (Russia, Central Asia, China, SE Asia)
  if (lat > 10 && lat < 74 && lon >= 40 && lon < 146) {
    if (lat < 22 && lon > 108 && lon < 122) return false;
    if (lat < 18 && lon > 60 && lon < 71) return false;
    if (lat < 18 && lon > 82 && lon < 97) return false;
    return true;
  }
  // India peninsula refinement
  if (lat > 8 && lat < 30 && lon >= 68 && lon <= 89) {
    const narrow = 10.5 * (1 - (lat - 8) / 22);
    return Math.abs(lon - 78.5) < 10.5 - narrow * 0.55;
  }
  // Japan / Maritime SE Asia
  if (lat > 31 && lat < 44 && lon > 130 && lon < 144) return true;
  if (lat > -8 && lat < 6 && lon > 96 && lon < 126) return true;
  // Australia
  if (lat > -38 && lat < -11 && lon > 113 && lon < 154) {
    if (lat < -30 && lon < 130) return false;
    return true;
  }
  return false;
}

function safeCreateRenderer(container) {
  try {
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 400, container.clientHeight || 400);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    return renderer;
  } catch {
    return null;
  }
}

export function initHeroGlobe(container, pins, onPinSelect) {
  if (!container) return () => {};
  const renderer = safeCreateRenderer(container);
  if (!renderer) return () => {};

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    36,
    (container.clientWidth || 500) / (container.clientHeight || 500),
    0.1,
    100
  );
  camera.position.set(0, 0.25, 6.2);

  // Museum studio lighting
  const ambient = new THREE.AmbientLight(0xdce6f7, 0.85);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffe6b0, 2.2);
  keyLight.position.set(5, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x4c78b8, 1.4);
  rimLight.position.set(-5, 2, -4);
  scene.add(rimLight);

  const warmFill = new THREE.PointLight(0xc9a84c, 1.5, 16);
  warmFill.position.set(-3, -3, 4);
  scene.add(warmFill);

  const rootGroup = new THREE.Group();
  // Orient globe nicely facing Europe / Middle East / India / North Atlantic on load
  rootGroup.rotation.y = -Math.PI * 0.65;
  rootGroup.rotation.x = 0.28;
  scene.add(rootGroup);

  const RADIUS = 1.62;

  // Inner matte navy core sphere
  const sphereGeo = new THREE.SphereGeometry(RADIUS - 0.015, 64, 64);
  const sphereMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d2244,
    roughness: 0.55,
    metalness: 0.35,
    clearcoat: 0.25,
    clearcoatRoughness: 0.5
  });
  const coreSphere = new THREE.Mesh(sphereGeo, sphereMat);
  rootGroup.add(coreSphere);

  // Subtle fresnel rim shell
  const haloGeo = new THREE.SphereGeometry(RADIUS + 0.075, 48, 48);
  const haloMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    uniforms: {
      color: { value: new THREE.Color(0xc9a84c) }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        float rim = 1.0 - max(dot(normalize(vNormal), normalize(vViewPos)), 0.0);
        float intensity = pow(rim, 3.0) * 0.38;
        gl_FragColor = vec4(color, intensity);
      }
    `
  });
  rootGroup.add(new THREE.Mesh(haloGeo, haloMat));

  // Fine brass lat/lon meridians
  const lineMat = new THREE.LineBasicMaterial({
    color: 0xc9a84c,
    transparent: true,
    opacity: 0.14
  });
  const eqMat = new THREE.LineBasicMaterial({
    color: 0xe2c078,
    transparent: true,
    opacity: 0.34
  });

  for (let lat = -60; lat <= 60; lat += 30) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 4) {
      pts.push(latLonToVec3(lat, lon, RADIUS));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    rootGroup.add(new THREE.Line(geo, lat === 0 ? eqMat : lineMat));
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const pts = [];
    for (let lat = -84; lat <= 84; lat += 4) {
      pts.push(latLonToVec3(lat, lon, RADIUS));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    rootGroup.add(new THREE.Line(geo, lineMat));
  }

  // Gold continent dot relief
  const dotPositions = [];
  for (let lat = -60; lat <= 78; lat += 3.2) {
    const stepLon = Math.max(3.2, 3.2 / Math.max(0.25, Math.cos((lat * Math.PI) / 180)));
    for (let lon = -180; lon < 180; lon += stepLon) {
      if (isApproxLand(lat, lon)) {
        const p = latLonToVec3(lat, lon, RADIUS + 0.008);
        dotPositions.push(p.x, p.y, p.z);
      }
    }
  }
  const dotsGeo = new THREE.BufferGeometry();
  dotsGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPositions, 3));
  const dotsMat = new THREE.PointsMaterial({
    color: 0xe2c078,
    size: 0.036,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true
  });
  rootGroup.add(new THREE.Points(dotsGeo, dotsMat));

  // Brushed brass armillary rings (stationary/counter-rotating architectural cradle)
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc9a84c,
    metalness: 0.85,
    roughness: 0.25
  });
  const lightBrassMat = new THREE.MeshStandardMaterial({
    color: 0xe2c078,
    metalness: 0.88,
    roughness: 0.22
  });

  const ringOuterGroup = new THREE.Group();
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.022, 18, 128), brassMat);
  outerRing.rotation.x = Math.PI * 0.42;
  outerRing.rotation.y = 0.2;
  ringOuterGroup.add(outerRing);

  // Subtle compass tick marks on outer armillary ring
  const tickGroup = new THREE.Group();
  tickGroup.rotation.copy(outerRing.rotation);
  const tickGeo = new THREE.BoxGeometry(0.012, 0.08, 0.012);
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const t = new THREE.Mesh(tickGeo, i % 6 === 0 ? lightBrassMat : brassMat);
    const r = i % 6 === 0 ? 2.16 : 2.13;
    t.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
    t.rotation.z = a + Math.PI / 2;
    tickGroup.add(t);
  }
  ringOuterGroup.add(tickGroup);
  scene.add(ringOuterGroup);

  const ringInnerGroup = new THREE.Group();
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.012, 12, 128), lightBrassMat);
  innerRing.rotation.x = -Math.PI * 0.28;
  innerRing.rotation.y = 0.52;
  ringInnerGroup.add(innerRing);

  // Small brass orbital marker bead
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), lightBrassMat);
  bead.position.set(1.88, 0, 0);
  innerRing.add(bead);
  scene.add(ringInnerGroup);

  // Geodesic arcs connecting Jaipur <-> New York, Paris, Dubai, Kanpur
  const pinMap = new Map();
  const pinMeshes = [];
  const pinPulses = [];

  pins.forEach((pin) => {
    const pos = latLonToVec3(pin.lat, pin.lon, RADIUS + 0.015);
    pinMap.set(pin.id, pos);

    const normal = pos.clone().normalize();
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.16, 10),
      lightBrassMat
    );
    stem.position.copy(pos).addScaledVector(normal, 0.08);
    stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    rootGroup.add(stem);

    const headMat = new THREE.MeshStandardMaterial({
      color: pin.id === 'paris' || pin.id === 'newyork' ? 0xffe4a1 : 0xe2c078,
      emissive: 0xc9a84c,
      emissiveIntensity: 0.45,
      metalness: 0.7,
      roughness: 0.2
    });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.056, 20, 20), headMat);
    head.position.copy(pos).addScaledVector(normal, 0.165);
    head.userData = { pin };
    rootGroup.add(head);
    pinMeshes.push(head);

    // Invisible larger hit sphere for effortless hover/click
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 12),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.copy(head.position);
    hit.userData = { pin };
    rootGroup.add(hit);
    pinMeshes.push(hit);

    // Subtle pulsing collar ring on surface
    const collar = new THREE.Mesh(
      new THREE.RingGeometry(0.045, 0.068, 28),
      new THREE.MeshBasicMaterial({
        color: 0xe2c078,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide
      })
    );
    collar.position.copy(pos).addScaledVector(normal, 0.012);
    collar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    rootGroup.add(collar);
    pinPulses.push({ collar, offset: Math.random() * Math.PI * 2 });
  });

  const arcPairs = [
    ['jaipur', 'newyork'],
    ['jaipur', 'paris'],
    ['jaipur', 'dubai'],
    ['kanpur', 'jaipur'],
    ['newyork', 'paris']
  ];

  const travelingBeads = [];
  arcPairs.forEach(([fromId, toId], idx) => {
    const start = pinMap.get(fromId);
    const end = pinMap.get(toId);
    if (!start || !end) return;

    const mid = start.clone().add(end).multiplyScalar(0.5);
    const dist = start.distanceTo(end);
    mid.normalize().multiplyScalar(RADIUS + 0.18 + dist * 0.24);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = curve.getPoints(48);
    const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const arcMat = new THREE.LineBasicMaterial({
      color: 0xe2c078,
      transparent: true,
      opacity: idx < 2 ? 0.65 : 0.42
    });
    rootGroup.add(new THREE.Line(arcGeo, arcMat));

    const traveler = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff0c4 })
    );
    rootGroup.add(traveler);
    travelingBeads.push({ curve, mesh: traveler, speed: 0.2 + idx * 0.045, t: idx * 0.19 });
  });

  // Interaction state
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let velY = 0.0022;
  let velX = 0;
  let autoSpin = true;
  let pointerMoved = false;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const onPointerDown = (e) => {
    isDragging = true;
    pointerMoved = false;
    prevX = e.clientX;
    prevY = e.clientY;
    autoSpin = false;
    container.classList.add('is-dragging');
  };

  const onPointerMove = (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    if (isDragging) {
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) pointerMoved = true;
      velY = dx * 0.0055;
      velX = dy * 0.004;
      rootGroup.rotation.y += velY;
      rootGroup.rotation.x = Math.max(-0.85, Math.min(0.95, rootGroup.rotation.x + velX));
      prevX = e.clientX;
      prevY = e.clientY;
    } else {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pinMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    }
  };

  const onPointerUp = (e) => {
    if (!isDragging) return;
    isDragging = false;
    container.classList.remove('is-dragging');

    if (!pointerMoved) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pinMeshes, false);
      if (hits.length > 0 && onPinSelect) {
        onPinSelect(hits[0].object.userData.pin);
      }
    }
  };

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  const focusOnPin = (pinId) => {
    const pin = pins.find((p) => p.id === pinId);
    if (!pin) return;
    const targetRotY = -((pin.lon + 90) * Math.PI) / 180;
    const targetRotX = Math.max(-0.6, Math.min(0.7, (pin.lat * Math.PI) / 180 * 0.65));
    targetFocus = { y: targetRotY, x: targetRotX, frames: 60 };
    autoSpin = false;
  };
  let targetFocus = null;

  // Resize observer
  const handleResize = () => {
    const w = container.clientWidth || 420;
    const h = container.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  const ro = new ResizeObserver(handleResize);
  ro.observe(container);

  let rafId = 0;
  let lastTime = performance.now();
  const clockStart = lastTime;

  const animate = (now) => {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = (now - clockStart) / 1000;

    if (targetFocus && targetFocus.frames > 0) {
      const diffY = ((targetFocus.y - rootGroup.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      rootGroup.rotation.y += diffY * 0.09;
      rootGroup.rotation.x += (targetFocus.x - rootGroup.rotation.x) * 0.09;
      targetFocus.frames -= 1;
    } else if (!isDragging) {
      rootGroup.rotation.y += autoSpin ? 0.0024 : velY;
      velY *= 0.94;
      if (Math.abs(velY) < 0.0005 && !autoSpin) {
        velY = 0.0014;
      }
      rootGroup.rotation.x = Math.max(
        -0.85,
        Math.min(0.95, rootGroup.rotation.x + velX * 0.5)
      );
      velX *= 0.92;
    }

    ringOuterGroup.rotation.y = Math.sin(t * 0.25) * 0.14;
    ringOuterGroup.rotation.z = t * 0.06;
    ringInnerGroup.rotation.x = Math.cos(t * 0.22) * 0.12;
    ringInnerGroup.rotation.y = -t * 0.16;

    pinPulses.forEach(({ collar, offset }) => {
      const s = 1 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.6 + offset));
      collar.scale.set(s, s, 1);
      collar.material.opacity = 0.8 - 0.5 * (0.5 + 0.5 * Math.sin(t * 2.6 + offset));
    });

    travelingBeads.forEach((b) => {
      b.t = (b.t + dt * b.speed) % 1;
      const pos = b.curve.getPoint(b.t);
      b.mesh.position.copy(pos);
    });

    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(animate);

  const cleanup = () => {
    cancelAnimationFrame(rafId);
    ro.disconnect();
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    renderer.dispose();
  };
  cleanup.focusOnPin = focusOnPin;
  return cleanup;
}

export function initQuoteGyro(container) {
  if (!container) return () => {};
  const renderer = safeCreateRenderer(container);
  if (!renderer) return () => {};

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    38,
    (container.clientWidth || 1200) / (container.clientHeight || 360),
    0.1,
    100
  );
  camera.position.z = 8.5;

  const amb = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(amb);
  const light = new THREE.DirectionalLight(0xe2c078, 1.8);
  light.position.set(4, 5, 6);
  scene.add(light);

  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xc9a84c,
    metalness: 0.88,
    roughness: 0.3,
    transparent: true,
    opacity: 0.32
  });
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.018, 12, 128), mat);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.014, 12, 128), mat);
  const r3 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 12, 128), mat);
  r2.rotation.y = Math.PI / 3;
  r3.rotation.x = Math.PI / 2.5;
  group.add(r1, r2, r3);
  scene.add(group);

  const handleResize = () => {
    const w = container.clientWidth || 1200;
    const h = container.clientHeight || 360;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  const ro = new ResizeObserver(handleResize);
  ro.observe(container);

  let rafId = 0;
  const start = performance.now();
  const tick = (now) => {
    rafId = requestAnimationFrame(tick);
    const t = (now - start) / 1000;
    r1.rotation.x = t * 0.14;
    r1.rotation.y = t * 0.1;
    r2.rotation.y = -t * 0.16;
    r2.rotation.z = t * 0.08;
    r3.rotation.x = t * 0.19;
    r3.rotation.z = -t * 0.12;
    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(rafId);
    ro.disconnect();
    renderer.dispose();
  };
}

export function initDelegateMonoliths(container, metrics, onSelect) {
  if (!container) return () => {};
  const renderer = safeCreateRenderer(container);
  if (!renderer) return () => {};

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    36,
    (container.clientWidth || 560) / (container.clientHeight || 420),
    0.1,
    100
  );
  camera.position.set(0.3, 2.7, 6.2);
  camera.lookAt(0, 0.9, 0);

  const amb = new THREE.AmbientLight(0xfff5e1, 0.95);
  scene.add(amb);

  const key = new THREE.DirectionalLight(0xfff0cc, 1.85);
  key.position.set(5, 8, 6);
  scene.add(key);

  const cool = new THREE.DirectionalLight(0x6d92c7, 0.9);
  cool.position.set(-5, 4, -3);
  scene.add(cool);

  const stage = new THREE.Group();
  stage.rotation.y = -0.32;
  scene.add(stage);

  // Matte stone plinth base
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(5.0, 0.28, 2.2),
    new THREE.MeshStandardMaterial({
      color: 0x0d2244,
      roughness: 0.45,
      metalness: 0.25
    })
  );
  plinth.position.y = -0.14;
  stage.add(plinth);

  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(5.06, 0.035, 2.26),
    new THREE.MeshStandardMaterial({
      color: 0xc9a84c,
      metalness: 0.85,
      roughness: 0.24
    })
  );
  trim.position.y = 0.01;
  stage.add(trim);

  const colorMap = {
    gold: 0xc9a84c,
    lightgold: 0xe2c078,
    slate: 0x264675,
    navy: 0x162e52
  };

  const bars = [];
  const capMat = new THREE.MeshStandardMaterial({
    color: 0xe8cc86,
    metalness: 0.9,
    roughness: 0.2
  });

  const spacing = 1.12;
  const startX = -((metrics.length - 1) * spacing) / 2;

  metrics.forEach((m, i) => {
    const fullH = Math.max(0.62, m.height * 2.55);
    const barMat = new THREE.MeshStandardMaterial({
      color: colorMap[m.tone] || 0x1e3a62,
      metalness: m.tone === 'gold' || m.tone === 'lightgold' ? 0.72 : 0.35,
      roughness: m.tone === 'gold' || m.tone === 'lightgold' ? 0.26 : 0.42
    });

    const holder = new THREE.Group();
    holder.position.set(startX + i * spacing, 0.03, 0);

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, fullH, 0.68), barMat);
    mesh.position.y = fullH / 2;
    mesh.userData = { index: i, metric: m };
    holder.add(mesh);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.045, 0.72), capMat);
    cap.position.y = fullH + 0.02;
    holder.add(cap);

    stage.add(holder);
    bars.push({ holder, mesh, cap, fullH, targetScale: 0.08, index: i, metric: m });
    holder.scale.y = 0.08;
  });

  // Gentle drag to inspect angles
  let dragging = false;
  let lastX = 0;
  let moved = false;
  let targetRotY = -0.32;
  let activeIdx = 0;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const onDown = (e) => {
    dragging = true;
    moved = false;
    lastX = e.clientX;
  };
  const onMove = (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    if (dragging) {
      const dx = e.clientX - lastX;
      if (Math.abs(dx) > 2) moved = true;
      targetRotY = Math.max(-0.95, Math.min(0.95, targetRotY + dx * 0.006));
      lastX = e.clientX;
    } else {
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(bars.map((b) => b.mesh), false);
      renderer.domElement.style.cursor = hit.length ? 'pointer' : 'grab';
    }
  };
  const onUp = (e) => {
    if (!dragging) return;
    dragging = false;
    if (!moved) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(bars.map((b) => b.mesh), false);
      if (hit.length) {
        activeIdx = hit[0].object.userData.index;
        if (onSelect) onSelect(activeIdx);
      }
    }
  };

  renderer.domElement.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  // Trigger rise-in when visible
  let revealed = false;
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        revealed = true;
        bars.forEach((b) => (b.targetScale = 1));
      }
    },
    { threshold: 0.2 }
  );
  io.observe(container);

  const handleResize = () => {
    const w = container.clientWidth || 560;
    const h = container.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  const ro = new ResizeObserver(handleResize);
  ro.observe(container);

  let rafId = 0;
  const t0 = performance.now();
  const animate = (now) => {
    rafId = requestAnimationFrame(animate);
    const t = (now - t0) / 1000;
    const idle = dragging ? 0 : Math.sin(t * 0.45) * 0.14;
    stage.rotation.y += (targetRotY + idle - stage.rotation.y) * 0.06;

    bars.forEach((b, i) => {
      const target = revealed ? (i === activeIdx ? 1.07 : 1.0) : 0.08;
      b.holder.scale.y += (target - b.holder.scale.y) * 0.09;
      b.mesh.material.emissive.setHex(i === activeIdx ? 0x6b531c : 0x000000);
      b.mesh.material.emissiveIntensity = i === activeIdx ? 0.35 : 0;
    });

    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(animate);

  const cleanup = () => {
    cancelAnimationFrame(rafId);
    io.disconnect();
    ro.disconnect();
    renderer.domElement.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    renderer.dispose();
  };
  cleanup.setActive = (idx) => {
    activeIdx = idx;
  };
  return cleanup;
}
