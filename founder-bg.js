
  
(function() {
  const container = document.getElementById('threejs-container-ANIMATION_ULTRA_CINEMATIC');
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1500);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);
  const spotLight = new THREE.SpotLight(0x4488ff, 2, 100);
  spotLight.position.set(20, 20, 20);
  scene.add(spotLight);

  // Starfield / Data Nebula
  const particlesCount = 3500;
  const positions = new Float32Array(particlesCount * 3);
  const sizes = new Float32Array(particlesCount);
  for(let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
    sizes[i] = Math.random();
  }
  const particlesGeometry = new THREE.BufferGeometry();
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  
  const particlesMaterial = new THREE.PointsMaterial({ 
    color: 0x4488ff, 
    size: 0.025, 
    transparent: true, 
    opacity: 0.25,
    blending: THREE.AdditiveBlending 
  });
  const particles = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particles);

  // Central Orbital Rings
  const ringGroup = new THREE.Group();
  scene.add(ringGroup);
  
  for(let i = 0; i < 4; i++) {
    const ringGeo = new THREE.TorusGeometry(15 + i * 5, 0.015, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ 
        color: 0x4488ff, 
        transparent: true, 
        opacity: 0.15 - (i * 0.03) 
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.random() * Math.PI;
    ring.rotation.y = Math.random() * Math.PI;
    ringGroup.add(ring);
  }

  camera.position.z = 25;

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  let scrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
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
    const time = Date.now() * 0.0005;

    particles.rotation.y += 0.0002;
    particles.rotation.x += 0.0001;
    
    ringGroup.children.forEach((ring, i) => {
        ring.rotation.z += 0.001 * (i + 1);
        ring.rotation.y += 0.0005 * (i + 1);
    });

    // Cinematic Camera Lead
    const targetZ = 25 + (scrollY * 0.01);
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    
    camera.position.x += (mouseX * 5 - camera.position.x) * 0.02;
    camera.position.y += (mouseY * 5 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();
})();


