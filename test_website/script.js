// ============================================
// SMOOTH SCROLL & ACTIVE NAV LINK
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// UPDATE ACTIVE NAV LINK ON SCROLL
// ============================================
const updateActiveLink = () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = 'var(--text-secondary)';
        }
    });
};

window.addEventListener('scroll', updateActiveLink);

// ============================================
// PARALLAX EFFECT ON HERO GRID
// ============================================
const heroGrid = document.querySelector('.hero-grid');

window.addEventListener('mousemove', (e) => {
    if (heroGrid) {
        const x = (window.innerWidth - e.clientX * 2) / 100;
        const y = (window.innerHeight - e.clientY * 2) / 100;
        heroGrid.style.transform = `translateY(calc(-50% + ${y}px)) translateX(${x}px)`;
    }
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card, .stat-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.borderBottomColor = 'rgba(37, 45, 71, 0.5)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================
// TYPEWRITER EFFECT ON HERO TITLE (Optional)
// ============================================
const typewriterEffect = () => {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const text = heroTitle.innerText;
    heroTitle.innerText = '';
    let index = 0;

    const type = () => {
        if (index < text.length) {
            heroTitle.innerText += text.charAt(index);
            index++;
            setTimeout(type, 30);
        }
    };

    // Uncomment to enable typewriter effect
    // type();
};

// Uncomment this line to enable typewriter effect when page loads
// window.addEventListener('load', typewriterEffect);

// ============================================
// GLITCH EFFECT ON HOVER (Optional Enhancement)
// ============================================
document.querySelectorAll('.project-card, .skill-category').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.filter = 'brightness(1.1)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.filter = 'brightness(1)';
    });
});

console.log('🚀 Byron Capulong\'s Portfolio - Hell Yeah! 🔥');
