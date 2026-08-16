
(function() {
  const container = document.getElementById('threejs-container-ANIMATION_23');
  const devicePixelRatio = window.devicePixelRatio || 1;
  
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
const pointLight = new THREE.PointLight(0x4488ff, 2, 20, 2);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

// Vision Sphere (Central Focus)
const geometry = new THREE.IcosahedronGeometry(2, 15);
const material = new THREE.MeshPhysicalMaterial({
    color: 0x4488ff,
    metalness: 0.1,
    roughness: 0.05,
    transmission: 0.9,
    thickness: 1.5,
    transparent: true,
    opacity: 0.8,
});
const visionSphere = new THREE.Mesh(geometry, material);
scene.add(visionSphere);

// Wireframe Overlay
const wireMaterial = new THREE.MeshBasicMaterial({ color: 0x4488ff, wireframe: true, transparent: true, opacity: 0.1 });
const wireSphere = new THREE.Mesh(geometry, wireMaterial);
wireSphere.scale.setScalar(1.01);
scene.add(wireSphere);

// Floating Rings
const rings = [];
for(let i=0; i<3; i++) {
    const ringGeo = new THREE.TorusGeometry(3 + i * 0.8, 0.02, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x4488ff, transparent: true, opacity: 0.3 - i*0.05 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.random() * Math.PI;
    ring.rotation.y = Math.random() * Math.PI;
    rings.push(ring);
    scene.add(ring);
}

// Particles
const particlesCount = 800;
const positions = new Float32Array(particlesCount * 3);
for(let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 15;
}
const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particlesMaterial = new THREE.PointsMaterial({ color: 0x4488ff, size: 0.015, transparent: true, opacity: 0.4 });
const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

camera.position.z = 8;

let mouseX = 0, mouseY = 0;
window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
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

    visionSphere.rotation.y += 0.002;
    visionSphere.rotation.z += 0.001;
    wireSphere.rotation.y -= 0.001;
    
    // Subtle float
    visionSphere.position.y = Math.sin(time) * 0.1;
    
    // Mouse react
    camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
    camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    rings.forEach((ring, i) => {
        ring.rotation.z += 0.001 * (i + 1);
        ring.rotation.x += 0.0005;
    });

    particles.rotation.y += 0.0003;
    
    renderer.render(scene, camera);
}
animate();

})();

