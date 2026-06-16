// Custom Cursor
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.custom-cursor-follower');
const links = document.querySelectorAll('a, .btn, .area-card, .dif-card, .acc-header, .art-card');

if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Smooth follow
        setTimeout(() => {
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }, 80);
    });

    links.forEach(link => {
        link.addEventListener('mouseenter', () => follower.classList.add('active'));
        link.addEventListener('mouseleave', () => follower.classList.remove('active'));
    });
} else {
    cursor.style.display = 'none';
    follower.style.display = 'none';
}

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
});

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Scroll Animations (GSAP Style via Intersection Observer)
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-up, .reveal-card').forEach(el => observer.observe(el));

// Parallax Effect for Images
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    document.querySelectorAll('.parallax-img').forEach(img => {
        img.style.transform = `translateY(${scrolled * 0.1}px)`;
    });
});

// Timeline Scroll Animation
const timelineItems = document.querySelectorAll('.timeline-item');
window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight * 0.8;
    timelineItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if(itemTop < triggerBottom) {
            item.classList.add('active');
        }
    });
});

// 3D Hover Effect on Cards
document.querySelectorAll('.hover-3d').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -10;
        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    });
});

// Depoimentos Slider
const track = document.getElementById('testimonialSlider');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;

function updateSlider(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(d => d.classList.remove('active'));
    dots[index].classList.add('active');
    currentIndex = index;
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        updateSlider(parseInt(dot.getAttribute('data-index')));
    });
});

// Auto slide
setInterval(() => {
    if(dots.length > 0) {
        let nextIndex = (currentIndex + 1) % dots.length;
        updateSlider(nextIndex);
    }
}, 5000);

// FAQ Accordion
document.querySelectorAll('.acc-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all
        document.querySelectorAll('.acc-item').forEach(acc => acc.classList.remove('active'));
        
        // Open clicked if it wasn't active
        if(!isActive) item.classList.add('active');
    });
});

// Fundo Animado com a Logo (Site Todo)
function createLogoParticles() {
    const container = document.getElementById('global-particles');
    if(!container) return;

    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.classList.add('logo-particle');
        
        // Tamanhos menores e mais sutis
        const size = Math.random() * 40 + 20;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        
        // Espalhadas por toda a tela
        p.style.left = `${Math.random() * 100}vw`;
        p.style.top = `${Math.random() * 100}vh`;
        
        // Velocidade lenta para ficar sutil
        const dur = Math.random() * 15 + 15;
        p.style.animationDuration = `${dur}s`;
        
        // Atrasos para não subirem todas juntas
        p.style.animationDelay = `-${Math.random() * 20}s`;
        
        container.appendChild(p);
    }
}

createLogoParticles();
