// Main JavaScript for Portfolio Website

// Global state
let currentTestimonial = 0;
let isFormSubmitting = false;

// ============================================
// Initialize on page load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLoader();
    initNavigation();
    initSkills();
    initProjects();
    initExperience();
    initTestimonials();
    initContactForm();
    initBackToTop();
    initCurrentYear();
    initWhatsAppButton();
    initFlipClock();
});

// ============================================
// Theme Toggle
// ============================================
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Add transition class for smooth animation
            html.style.transition = 'background-color 0.5s ease, color 0.5s ease';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Update particles color based on theme
            if (window.updateParticlesColor) {
                window.updateParticlesColor(newTheme);
            }
            
            // Remove transition after animation
            setTimeout(() => {
                html.style.transition = '';
            }, 500);
        });
    }
}

// ============================================
// Loader
// ============================================
function initLoader() {
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 1500);
        }
    });
}

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Active nav link on scroll
    const sections = document.querySelectorAll('.section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navToggle) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// Skills Section
// ============================================
function initSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    const skillTabs = document.querySelectorAll('.skill-tab');

    if (!skillsGrid || !portfolioData?.skills) return;

    // Skill icon mappings using DevIcons CDN
    const skillIcons = {
        'html5': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
        'css3': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
        'javascript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        'react': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        'nodejs': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
        'python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        'java': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
        'android': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg',
        'kotlin': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg',
        'firebase': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
        'tensorflow': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
        'pytorch': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
        'figma': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
        'photoshop': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg',
        'illustrator': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg',
        'canva': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg',
        'git': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
        'github': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
        'vscode': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
        'jupyter': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',
        'linux': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
        'docker': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
        'androidstudio': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg',
        'xml': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xml/xml-original.svg'
    };

    // Default icon for skills without specific icons
    const defaultIcon = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/devicon/devicon-original.svg';

    // Display skills for selected category
    function displaySkills(category) {
        const skills = portfolioData.skills[category] || [];
        
        skillsGrid.innerHTML = skills.map(skill => {
            const iconUrl = skillIcons[skill.icon] || defaultIcon;
            return `
                <div class="skill-card">
                    <div class="skill-icon">
                        <img src="${iconUrl}" alt="${skill.name}" style="width: 50px; height: 50px; object-fit: contain;">
                    </div>
                    <h3 class="skill-name">${skill.name}</h3>
                    <p class="skill-level">${skill.level}</p>
                </div>
            `;
        }).join('');
    }

    // Tab switching
    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            skillTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Display skills for selected category
            const category = tab.getAttribute('data-category');
            displaySkills(category);
        });
    });

    // Display web development skills by default
    displaySkills('webdev');
}

// ============================================
// Projects Section
// ============================================
function initProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (!projectsGrid || !portfolioData?.projects) return;

    // Display projects
    function displayProjects(filter = 'all') {
        let filteredProjects = portfolioData.projects;
        
        if (filter !== 'all') {
            filteredProjects = portfolioData.projects.filter(p => p.category === filter);
        }

        projectsGrid.innerHTML = filteredProjects.map(project => `
            <div class="project-card" data-category="${project.category}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%23000000%22 width=%22400%22 height=%22300%22/%3E%3Ctext fill=%22%23ffd700%22 font-family=%22Arial%22 font-size=%2220%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E${project.title}%3C/text%3E%3C/svg%3E'">
                    <div class="project-overlay"></div>
                    <div class="project-links">
                        ${project.github ? `
                            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View code">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                                </svg>
                            </a>
                        ` : ''}
                        ${project.live ? `
                            <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View live">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                                    <polyline points="15 3 21 3 21 9"/>
                                    <line x1="10" y1="14" x2="21" y2="3"/>
                                </svg>
                            </a>
                        ` : ''}
                    </div>
                </div>
                <div class="project-content">
                    <p class="project-category">${project.category}</p>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    ${project.metrics ? `
                        <div class="project-metrics">
                            <div class="metric-item">
                                <span class="metric-icon">📈</span>
                                <span class="metric-value">${project.metrics.customers}</span>
                                <span class="metric-label">Customers</span>
                            </div>
                            <div class="metric-item">
                                <span class="metric-icon">⭐</span>
                                <span class="metric-value">${project.metrics.reliability}</span>
                                <span class="metric-label">Rating</span>
                            </div>
                            <div class="metric-item">
                                <span class="metric-icon">🚀</span>
                                <span class="metric-value">${project.metrics.conversion}</span>
                                <span class="metric-label">Conversion</span>
                            </div>
                        </div>
                    ` : ''}
                    <div class="project-tech">
                        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Display filtered projects
            const filter = btn.getAttribute('data-filter');
            displayProjects(filter);
        });
    });

    // Display all projects by default
    displayProjects();
}

// ============================================
// Experience Section
// ============================================
function initExperience() {
    const timeline = document.getElementById('timeline');
    const expTabs = document.querySelectorAll('.exp-tab');

    if (!timeline || !portfolioData?.experience) return;

    // Display experience/education
    function displayTimeline(type) {
        const items = portfolioData.experience[type] || [];
        
        timeline.innerHTML = items.map(item => `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <p class="timeline-date">${item.date}</p>
                <h3 class="timeline-title">${item.title}</h3>
                <p class="timeline-company">${item.company}</p>
                <p class="timeline-description">${item.description}</p>
            </div>
        `).join('');
    }

    // Tab switching
    expTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            expTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Display timeline for selected type
            const type = tab.getAttribute('data-tab');
            displayTimeline(type);
        });
    });

    // Display work experience by default
    displayTimeline('work');
}

// ============================================
// Testimonials Section
// ============================================
function initTestimonials() {
    const slider = document.getElementById('testimonials-slider');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    const dotsContainer = document.getElementById('slider-dots');

    if (!slider || !portfolioData?.testimonials) return;

    const testimonials = portfolioData.testimonials;
    const cardWidth = 356; // card width + gap

    // Display all testimonials in the scrollable slider
    function displayTestimonials() {
        slider.innerHTML = testimonials.map((testimonial, index) => `
            <div class="testimonial-card" data-index="${index}">
                <div class="testimonial-quote">"</div>
                <p class="testimonial-text">${testimonial.text}</p>
                <div class="testimonial-author">
                    <img src="${testimonial.image}" alt="${testimonial.author}" class="author-image" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22%3E%3Ccircle fill=%22%23ffd700%22 cx=%2230%22 cy=%2230%22 r=%2230%22/%3E%3Ctext fill=%22black%22 font-family=%22Arial%22 font-size=%2224%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E${testimonial.author.charAt(0)}%3C/text%3E%3C/svg%3E'">
                    <div class="author-info">
                        <h4>${testimonial.author}</h4>
                        <p>${testimonial.role}</p>
                    </div>
                </div>
            </div>
        `).join('');

        // Hide dots container since we're using scroll now
        if (dotsContainer) {
            dotsContainer.style.display = 'none';
        }
    }

    // Scroll navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            slider.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
    }

    // Auto-scroll testimonials
    let autoScrollInterval = setInterval(() => {
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (slider.scrollLeft >= maxScroll - 10) {
            slider.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            slider.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
    }, 5000);

    // Pause auto-scroll on hover
    slider.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
    slider.addEventListener('mouseleave', () => {
        autoScrollInterval = setInterval(() => {
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            if (slider.scrollLeft >= maxScroll - 10) {
                slider.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                slider.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        }, 5000);
    });

    // Initial display
    displayTestimonials();
}

// ============================================
// Contact Form
// ============================================
function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');

    if (!form) return;

    // Form validation
    function validateField(field) {
        const value = field.value.trim();
        const errorElement = document.getElementById(`${field.name}-error`);
        let error = '';

        if (field.hasAttribute('required') && !value) {
            error = 'This field is required';
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                error = 'Please enter a valid email address';
            }
        } else if (field.hasAttribute('minlength')) {
            const minLength = parseInt(field.getAttribute('minlength'));
            if (value.length < minLength) {
                error = `Minimum ${minLength} characters required`;
            }
        }

        if (errorElement) {
            errorElement.textContent = error;
            errorElement.classList.toggle('visible', !!error);
        }

        field.classList.toggle('error', !!error);
        return !error;
    }

    // Validate on input
    form.querySelectorAll('.form-input').forEach(field => {
        field.addEventListener('blur', () => validateField(field));
        field.addEventListener('input', () => {
            if (field.classList.contains('error')) {
                validateField(field);
            }
        });
    });

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (isFormSubmitting) return;

        // Validate all fields
        const fields = form.querySelectorAll('.form-input[required]');
        let isValid = true;

        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        if (!isValid) {
            showFormStatus('Please fix the errors above', 'error');
            return;
        }

        // Check honeypot
        const honeypot = form.querySelector('input[name="website"]');
        if (honeypot && honeypot.value) {
            // Bot detected
            form.reset();
            return;
        }

        // Submit form via mailto
        isFormSubmitting = true;
        submitBtn.classList.add('loading');

        const formData = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            subject: form.subject.value.trim(),
            message: form.message.value.trim()
        };

        // Create mailto link with pre-filled data
        const mailtoLink = `mailto:yuvrajgargvanshi@gmail.com?subject=${encodeURIComponent(formData.subject + ' - From ' + formData.name)}&body=${encodeURIComponent(
            `From: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;

        // Show success message
        showFormStatus('Opening your email client...', 'success');

        // Open mailto link
        setTimeout(() => {
            window.open(mailtoLink, '_self');
        }, 500);
        
        // Reset form after a short delay
        setTimeout(() => {
            form.reset();
            isFormSubmitting = false;
            submitBtn.classList.remove('loading');
        }, 2000);
    });

    function showFormStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        
        setTimeout(() => {
            formStatus.className = 'form-status';
        }, 5000);
    }
}

// ============================================
// WhatsApp Button
// ============================================
function initWhatsAppButton() {
    const whatsappBtn = document.getElementById('whatsapp-btn');
    
    if (whatsappBtn && portfolioData?.contact?.whatsapp) {
        const phone = portfolioData.contact.whatsapp.replace(/[^0-9]/g, '');
        const message = encodeURIComponent('Hi! I found your portfolio and would like to connect.');
        whatsappBtn.href = `https://wa.me/${phone}?text=${message}`;
    }
}

// ============================================
// Back to Top Button
// ============================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');

    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// Current Year
// ============================================
function initCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ============================================
// Flip Clock
// ============================================
function initFlipClock() {
    const clockContainer = document.getElementById('flip-clock');
    if (!clockContainer) return;

    const hoursEl = clockContainer.querySelector('[data-unit="hours"]');
    const minutesEl = clockContainer.querySelector('[data-unit="minutes"]');
    const secondsEl = clockContainer.querySelector('[data-unit="seconds"]');

    function updateClock() {
        const now = new Date();
        
        // Get or set target time (10 minutes from first visit)
        let targetTime = localStorage.getItem('offerTargetTime');
        
        if (!targetTime) {
            // Set 10 minutes from now
            targetTime = new Date(now.getTime() + 10 * 60 * 1000).toISOString();
            localStorage.setItem('offerTargetTime', targetTime);
        }
        
        let targetDate = new Date(targetTime);
        let diff = targetDate - now;
        
        // If time expired, reset for another 10 minutes (looping offer)
        if (diff < 0) {
            targetTime = new Date(now.getTime() + 10 * 60 * 1000).toISOString();
            localStorage.setItem('offerTargetTime', targetTime);
            targetDate = new Date(targetTime);
            diff = targetDate - now;
        }
        
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        updateFlipCard(hoursEl, hours);
        updateFlipCard(minutesEl, minutes);
        updateFlipCard(secondsEl, seconds);
    }

    function updateFlipCard(card, value) {
        if (!card) return;
        
        const formattedValue = value.toString().padStart(2, '0');
        const top = card.querySelector('.top');
        const bottom = card.querySelector('.bottom');
        const topBack = card.querySelector('.top-back');
        const bottomBack = card.querySelector('.bottom-back');

        const currentValue = top.textContent;

        if (currentValue !== formattedValue) {
            // Set new values to back cards
            topBack.textContent = formattedValue;
            bottomBack.textContent = formattedValue;

            // Trigger flip
            card.classList.add('flip');

            // After animation, update front cards and remove flip class
            setTimeout(() => {
                top.textContent = formattedValue;
                bottom.textContent = formattedValue;
                card.classList.remove('flip');
            }, 600); // Match CSS transition duration
        }
    }

    // Initial call
    updateClock();
    
    // Update every second
    setInterval(updateClock, 1000);
}

// ============================================
// Utility Functions
// ============================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
