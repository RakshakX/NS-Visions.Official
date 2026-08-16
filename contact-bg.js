
(function() {
  const container = document.getElementById('threejs-container-ANIMATION_38');
  const devicePixelRatio = window.devicePixelRatio || 1;
  
(function() {
  const container = document.getElementById('threejs-container-ANIMATION_CONTACT');
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const pointLight = new THREE.PointLight(0x4488ff, 2, 50);
  pointLight.position.set(10, 10, 10);
  scene.add(pointLight);

  // Floating Message Fragments / Particles
  const particlesCount = 1500;
  const positions = new Float32Array(particlesCount * 3);
  for(let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 40;
  }
  const particlesGeometry = new THREE.BufferGeometry();
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particlesMaterial = new THREE.PointsMaterial({ 
    color: 0x4488ff, 
    size: 0.015, 
    transparent: true, 
    opacity: 0.3 
  });
  const particles = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particles);

  // Glass Communication Sphere (Abstract communication hub)
  const sphereGeo = new THREE.IcosahedronGeometry(6, 2);
  const sphereMat = new THREE.MeshPhysicalMaterial({
    color: 0x4488ff,
    metalness: 0.1,
    roughness: 0.05,
    transmission: 0.9,
    thickness: 1,
    transparent: true,
    opacity: 0.2
  });
  const commSphere = new THREE.Mesh(sphereGeo, sphereMat);
  commSphere.position.z = -5;
  scene.add(commSphere);

  // Wireframe for depth
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x4488ff, wireframe: true, transparent: true, opacity: 0.1 });
  const wireSphere = new THREE.Mesh(sphereGeo, wireMat);
  wireSphere.scale.setScalar(1.02);
  commSphere.add(wireSphere);

  // Connection Lines
  const lineGroup = new THREE.Group();
  scene.add(lineGroup);
  for(let i=0; i<8; i++) {
    const lineGeo = new THREE.TorusGeometry(8 + i * 1.5, 0.01, 16, 100);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0x4488ff, transparent: true, opacity: 0.1 - i*0.01 });
    const line = new THREE.Mesh(lineGeo, lineMat);
    line.rotation.x = Math.random() * Math.PI;
    line.rotation.y = Math.random() * Math.PI;
    lineGroup.add(line);
  }

  camera.position.z = 15;

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  let scrollY = 0;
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
    const time = Date.now() * 0.001;

    particles.rotation.y += 0.0001;
    commSphere.rotation.y += 0.002;
    commSphere.rotation.x += 0.001;
    
    lineGroup.children.forEach((line, i) => {
      line.rotation.z += 0.001 * (i + 1);
    });

    // Scroll-driven depth
    camera.position.z = 15 + (scrollY * 0.005);
    
    // Mouse react
    camera.position.x += (mouseX * 3 - camera.position.x) * 0.05;
    camera.position.y += (mouseY * 3 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();
})();

})();
