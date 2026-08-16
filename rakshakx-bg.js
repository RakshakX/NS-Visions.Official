
(function() {
  const container = document.getElementById('threejs-container-ANIMATION_21');
  const devicePixelRatio = window.devicePixelRatio || 1;
  (function() {
  const container1 = document.getElementById('threejs-container');
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambientLight);
  const spotLight = new THREE.SpotLight(0x4488ff, 2, 100, Math.PI * 0.1, 0.25, 1);
  spotLight.position.set(5, 5, 5);
  scene.add(spotLight);

  // Phone Group
  const phoneGroup = new THREE.Group();
  scene.add(phoneGroup);

  // Phone Body
  const bodyGeometry = new THREE.BoxGeometry(2.5, 5, 0.2);
  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x0a0a0a,
    metalness: 0.9,
    roughness: 0.1,
    transmission: 0.2,
    thickness: 0.5
  });
  const phoneBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
  phoneGroup.add(phoneBody);

  // Phone Screen
  const screenGeometry = new THREE.PlaneGeometry(2.3, 4.8);
  const screenMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
  const phoneScreen = new THREE.Mesh(screenGeometry, screenMaterial);
  phoneScreen.position.z = 0.11;
  phoneGroup.add(phoneScreen);

  // Glass Ring
  const ringGeometry = new THREE.TorusGeometry(3.5, 0.05, 16, 100);
  const ringMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x4488ff,
    transmission: 1,
    opacity: 0.5,
    transparent: true,
    roughness: 0
  });
  const glassRing = new THREE.Mesh(ringGeometry, ringMaterial);
  scene.add(glassRing);

  // Floating UI Cards (Orbiting)
  const cards = [];
  const cardGeometry = new THREE.PlaneGeometry(0.8, 0.5);
  const cardMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.9,
    opacity: 0.2,
    transparent: true,
    roughness: 0.1
  });

  const cardLabels = ['SOS', 'LIVE', 'VOICE', 'CONTACTS', 'BOT'];
  cardLabels.forEach((label, i) => {
    const card = new THREE.Mesh(cardGeometry, cardMaterial);
    const angle = (i / cardLabels.length) * Math.PI * 2;
    card.position.set(Math.cos(angle) * 4, Math.sin(angle) * 4, 0);
    cards.push(card);
    scene.add(card);
  });

  // Particles
  const particlesCount = 300;
  const positions = new Float32Array(particlesCount * 3);
  for(let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
  }
  const particlesGeometry = new THREE.BufferGeometry();
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particlesMaterial = new THREE.PointsMaterial({ color: 0x4488ff, size: 0.02, transparent: true, opacity: 0.4 });
  const particles = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particles);

  camera.position.z = 8;

  let scrollPercent = 0;
  window.addEventListener('scroll', () => {
    const h = document.documentElement, b = document.body, st = 'scrollTop', sh = 'scrollHeight';
    scrollPercent = (h[st]||b[st]) / ((h[sh]||b[sh]) - h.clientHeight);
  });

  window.addEventListener('resize', () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });

  function animate() {
    requestAnimationFrame(animate);
    const time = Date.now() * 0.001;

    // Scroll-driven logic
    const rotY = scrollPercent * Math.PI * 2;
    phoneGroup.rotation.y = THREE.MathUtils.lerp(phoneGroup.rotation.y, rotY, 0.05);
    phoneGroup.position.x = Math.sin(scrollPercent * Math.PI) * 2;
    
    // Ring motion
    glassRing.rotation.z += 0.005;
    const ringScale = 1 + Math.sin(time) * 0.05 + scrollPercent;
    glassRing.scale.set(ringScale, ringScale, ringScale);

    // Orbiting cards
    cards.forEach((card, i) => {
      const angle = (i / cards.length) * Math.PI * 2 + time * 0.2 + (scrollPercent * 4);
      card.position.x = Math.cos(angle) * 4;
      card.position.y = Math.sin(angle) * 4;
      card.position.z = Math.sin(time + i) * 0.5;
      card.lookAt(camera.position);
    });

    particles.rotation.y += 0.0005;
    renderer.render(scene, camera);
  }
  animate();
})();
})();
