// 3D Background Animation with Three.js
function init3DBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 30;

    // Check current theme
    const isDarkTheme = () => document.documentElement.getAttribute('data-theme') !== 'light';
    const getParticleColor = () => isDarkTheme() ? 0xf5c518 : 0xd4a017;
    const getParticleOpacity = () => isDarkTheme() ? 0.6 : 0.4;

    // Create particles with varying sizes
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);
    const sizesArray = new Float32Array(particlesCount);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100;
    }
    for (let i = 0; i < particlesCount; i++) {
        sizesArray[i] = Math.random() * 0.15 + 0.05;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.12,
        color: getParticleColor(),
        transparent: true,
        opacity: getParticleOpacity(),
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Create more dynamic geometric shapes
    const geometries = [
        new THREE.TorusGeometry(5, 1.2, 16, 100),
        new THREE.OctahedronGeometry(4.5),
        new THREE.IcosahedronGeometry(3.5),
        new THREE.TorusKnotGeometry(3, 0.8, 100, 16),
        new THREE.DodecahedronGeometry(3)
    ];

    const shapeMaterial = new THREE.MeshPhongMaterial({
        color: getParticleColor(),
        wireframe: true,
        transparent: true,
        opacity: 0.25
    });

    const meshes = [];
    geometries.forEach((geo, index) => {
        const mesh = new THREE.Mesh(geo, shapeMaterial.clone());
        const angle = (index / geometries.length) * Math.PI * 2;
        mesh.position.set(
            Math.cos(angle) * 18,
            Math.sin(angle) * 12,
            Math.sin(angle * 2) * 8 - 5
        );
        scene.add(mesh);
        meshes.push(mesh);
    });

    // Add glowing center sphere
    const glowGeometry = new THREE.SphereGeometry(2, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: getParticleColor(),
        transparent: true,
        opacity: 0.15
    });
    const glowSphere = new THREE.Mesh(glowGeometry, glowMaterial);
    glowSphere.position.set(15, 0, 0);
    scene.add(glowSphere);

    // Connecting lines between particles
    const linesMaterial = new THREE.LineBasicMaterial({
        color: getParticleColor(),
        transparent: true,
        opacity: 0.1
    });

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(getParticleColor(), 1.2);
    pointLight.position.set(20, 10, 15);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xffffff, 0.4);
    pointLight2.position.set(-20, -10, 10);
    scene.add(pointLight2);

    // Theme color update function
    window.updateParticlesColor = function(theme) {
        const color = theme === 'light' ? 0xd4a017 : 0xf5c518;
        const opacity = theme === 'light' ? 0.35 : 0.6;
        
        particlesMaterial.color.setHex(color);
        particlesMaterial.opacity = opacity;
        meshes.forEach(mesh => mesh.material.color.setHex(color));
        glowMaterial.color.setHex(color);
        pointLight.color.setHex(color);
    };

    // Mouse movement effect
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    document.addEventListener('mousemove', (event) => {
        targetX = (event.clientX / window.innerWidth) * 2 - 1;
        targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    let time = 0;

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;

        // Smooth mouse following
        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;

        // Rotate particles with wave motion
        particlesMesh.rotation.y += 0.0008;
        particlesMesh.rotation.x = Math.sin(time * 0.5) * 0.1;

        // Animate geometric shapes with unique patterns
        meshes.forEach((mesh, index) => {
            const speed = (index + 1) * 0.003;
            mesh.rotation.x += speed;
            mesh.rotation.y += speed * 1.2;
            mesh.rotation.z += speed * 0.5;
            
            // Floating motion
            mesh.position.y += Math.sin(time + index) * 0.02;
        });

        // Pulse the glow sphere
        glowSphere.scale.setScalar(1 + Math.sin(time * 2) * 0.1);
        glowMaterial.opacity = 0.15 + Math.sin(time * 3) * 0.05;

        // Camera movement based on mouse
        camera.position.x += (mouseX * 5 - camera.position.x) * 0.02;
        camera.position.y += (mouseY * 5 - camera.position.y) * 0.02;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// GSAP Scroll Animations
function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Animate text elements on scroll
    const animateElements = document.querySelectorAll('.animate-text');
    animateElements.forEach((element, index) => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1
        });
    });

    // Animate skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            delay: index * 0.05
        });
    });

    // Animate project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 80,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.15
        });
    });

    // Animate timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            x: -50,
            opacity: 0,
            duration: 0.6,
            delay: index * 0.1
        });
    });

    // Parallax effect for hero section
    gsap.to('.floating-cube', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 200,
        opacity: 0
    });

    // Section titles animation
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach((title) => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            scale: 0.5,
            opacity: 0,
            duration: 0.8
        });
    });
}

// Rotating title animation
function initRotatingTitle() {
    const titleElement = document.getElementById('rotating-title');
    if (!titleElement || !rotatingTitles) return;

    let currentIndex = 0;

    function rotateTitle() {
        titleElement.style.opacity = '0';
        titleElement.style.transform = 'translateY(-20px)';

        setTimeout(() => {
            currentIndex = (currentIndex + 1) % rotatingTitles.length;
            titleElement.textContent = rotatingTitles[currentIndex];
            titleElement.style.opacity = '1';
            titleElement.style.transform = 'translateY(0)';
        }, 500);
    }

    titleElement.style.transition = 'all 0.5s ease';
    setInterval(rotateTitle, 3000);
}

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const dataCount = counter.getAttribute('data-count');
        if (!dataCount) return; // Skip if no data-count attribute

        const target = parseInt(dataCount);
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        let animated = false;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    current = 0;
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.floor(current) + suffix;
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + suffix;
                        }
                    };
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// Custom cursor animation
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursor-follower');
    
    if (!cursor || !cursorFollower) return;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateFollower() {
        const diffX = mouseX - followerX;
        const diffY = mouseY - followerY;
        
        followerX += diffX * 0.1;
        followerY += diffY * 0.1;
        
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateFollower);
    }

    animateFollower();

    // Cursor hover effect
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorFollower.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursorFollower.classList.remove('hover');
        });
    });
}

// Floating elements animation
function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-cube, .floating-sphere');
    
    floatingElements.forEach((element, index) => {
        const speed = 3 + index;
        const delay = index * 0.5;
        
        gsap.to(element, {
            y: '+=30',
            rotation: '+=180',
            duration: speed,
            delay: delay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });
}

// Initialize all animations
function initAnimations() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            init3DBackground();
            initScrollAnimations();
            initRotatingTitle();
            animateCounters();
            initCustomCursor();
            initFloatingElements();
        });
    } else {
        init3DBackground();
        initScrollAnimations();
        initRotatingTitle();
        animateCounters();
        initCustomCursor();
        initFloatingElements();
    }
}

// Start animations
initAnimations();
