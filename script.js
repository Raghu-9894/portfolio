// ===== Cursor Glow =====
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ===== Particle Background =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.4 + 0.1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${this.opacity})`;
        ctx.fill();
    }
}
for (let i = 0; i < 80; i++) particles.push(new Particle());
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(124, 58, 237, ${0.06 * (1 - dist / 120)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== Navbar Scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Mobile Nav Toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
    });
});

// ===== Active Nav on Scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[data-section="${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        }
    });
});

// ===== Typing Effect =====
const roles = ['Web Developer', 'IT Student', 'Frontend Enthusiast', 'Creative Coder', 'Problem Solver'];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedRole = document.getElementById('typedRole');
function typeEffect() {
    const current = roles[roleIndex];
    typedRole.textContent = current.substring(0, charIndex);
    if (!isDeleting && charIndex < current.length) {
        charIndex++;
        setTimeout(typeEffect, 80);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 40);
    } else if (!isDeleting) {
        isDeleting = true;
        setTimeout(typeEffect, 1500);
    } else {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 400);
    }
}
typeEffect();

// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll('.glass-card, .section-header, .project-card, .hero-text, .hero-visual, .scroll-indicator');
revealElements.forEach(el => el.classList.add('reveal'));
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 100);
        }
    });
}, { threshold: 0.1 });
revealElements.forEach(el => observer.observe(el));



// ===== Contact Form =====
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message sent successfully! 🎉');
    e.target.reset();
});

function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Load Custom Admin Settings =====
function loadCustomSettings() {
    const data = JSON.parse(localStorage.getItem('portfolioData'));
    if (!data) return;

    if (data.name) {
        const heroName = document.getElementById('heroNameText');
        const aboutName = document.getElementById('aboutNameText');
        if (heroName) heroName.textContent = data.name;
        if (aboutName) aboutName.textContent = data.name;
    }
    
    if (data.avatar) {
        const heroAvatar = document.getElementById('heroAvatar');
        if (heroAvatar) heroAvatar.src = data.avatar;
    }
    
    if (data.bio) {
        const bioText = document.getElementById('heroBioText');
        if (bioText) bioText.textContent = data.bio;
    }
    
    if (data.about) {
        const aboutDesc = document.getElementById('aboutDescriptionText');
        if (aboutDesc) {
            const paragraphs = data.about.split('\n').filter(p => p.trim() !== '');
            aboutDesc.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
        }
    }
    
    if (data.resume) {
        const resumeBtn = document.getElementById('downloadResumeBtn');
        if (resumeBtn) {
            resumeBtn.href = data.resume;
        }
    }
    
    if (data.location) {
        const aboutLoc = document.getElementById('aboutLocationText');
        const contactLoc = document.getElementById('contactLocationText');
        if (aboutLoc) aboutLoc.textContent = data.location;
        if (contactLoc) contactLoc.textContent = data.location;
    }

    if (data.email) {
        const emLinks = document.querySelectorAll('a[aria-label="Email"], a[href^="mailto:"]');
        emLinks.forEach(link => {
            if(link.classList.contains('method-value')) {
                link.textContent = data.email;
            }
            link.href = 'mailto:' + data.email;
        });
    }
    
    if (data.github) {
        const ghLinks = document.querySelectorAll('a[aria-label="GitHub"], a[aria-label*="Code"]');
        ghLinks.forEach(link => link.href = data.github);
    }
    if (data.linkedin) {
        const liLinks = document.querySelectorAll('a[aria-label="LinkedIn"]');
        liLinks.forEach(link => link.href = data.linkedin);
    }
    if (data.instagram) {
        const igLinks = document.querySelectorAll('a[aria-label="Instagram"]');
        igLinks.forEach(link => link.href = data.instagram);
    }


    if (data.projects && data.projects.length > 0) {
        const projectsGrid = document.getElementById('projectsGrid');
        if (projectsGrid) {
            projectsGrid.innerHTML = ''; // Clear hardcoded HTML
            data.projects.forEach((proj, i) => {
                const card = document.createElement('div');
                card.className = 'project-card glass-card';
                card.id = `project${i + 1}`;
                card.innerHTML = `
                    <div class="project-image">
                        <img src="${proj.img}" alt="${proj.title}">
                        <div class="project-overlay">
                            <a href="${proj.live}" target="_blank" class="project-link" aria-label="View ${proj.title} Live"><i class="fas fa-external-link-alt"></i></a>
                            <a href="${proj.gh}" target="_blank" class="project-link" aria-label="View ${proj.title} Code"><i class="fab fa-github"></i></a>
                        </div>
                    </div>
                    <div class="project-info">
                        <h3>${proj.title}</h3>
                        <p>${proj.desc}</p>
                        <div class="project-tags">
                            <span>Tech</span>
                            <span>Project</span>
                        </div>
                    </div>
                `;
                projectsGrid.appendChild(card);
            });
        }
    }
}

// Run on load
document.addEventListener('DOMContentLoaded', loadCustomSettings);
