// ===== Navigation Functionality =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ===== Navbar Scroll Effect =====
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add background on scroll
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(15, 15, 30, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 15, 30, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Animate skill bars when skills section is visible
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
            
            // Animate stats when about section is visible
            if (entry.target.classList.contains('about')) {
                animateStats();
            }
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ===== Skill Bars Animation =====
let skillsAnimated = false;

function animateSkillBars() {
    if (skillsAnimated) return;
    
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar, index) => {
        setTimeout(() => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        }, index * 100);
    });
    
    skillsAnimated = true;
}

// ===== Stats Counter Animation =====
let statsAnimated = false;

function animateStats() {
    if (statsAnimated) return;
    
    const stats = document.querySelectorAll('.stat-item h4');
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + '+';
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current) + '+';
            }
        }, 30);
    });
    
    statsAnimated = true;
}

// ===== Portfolio Item Hover Effect =====
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// ===== Rotating Website Previews =====
const showcaseFrame = document.getElementById('showcase-frame');
const showcaseLink = document.getElementById('showcase-link');
const showcaseOpen = document.getElementById('showcase-open');
const showcaseTitle = document.getElementById('showcase-title');
const showcaseCategory = document.getElementById('showcase-category');
const showcaseToggle = document.getElementById('showcase-toggle');
const showcaseProjects = [
    {
        title: 'StarCoffee',
        category: 'Cafe Website',
        path: '../Alisha-Ijaz-Coffee-Shop-Caf-/index.html'
    },
    {
        title: 'Sooqly Online Store',
        category: 'E-Commerce',
        path: '../E-commerec/index.html'
    },
    {
        title: 'Luxe Events',
        category: 'Event Planning',
        path: '../Event-planner/index.html'
    },
    {
        title: 'Cravings Bakeshop',
        category: 'Bakery Website',
        path: '../bakery/index.html'
    },
    {
        title: 'Class Management System',
        category: 'Education Platform',
        path: '../class-management/index.html'
    }
];

if (showcaseFrame && showcaseLink && showcaseOpen && showcaseTitle && showcaseCategory && showcaseToggle) {
    let activeProject = 0;
    let rotationTimer;
    let isPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updateShowcase() {
        const project = showcaseProjects[activeProject];
        showcaseFrame.src = project.path;
        showcaseFrame.title = `${project.title} website preview`;
        showcaseLink.href = project.path;
        showcaseLink.setAttribute('aria-label', `Open the ${project.title} website`);
        showcaseOpen.href = project.path;
        showcaseTitle.textContent = project.title;
        showcaseCategory.textContent = project.category;
    }

    function moveShowcase(direction) {
        activeProject = (activeProject + direction + showcaseProjects.length) % showcaseProjects.length;
        updateShowcase();
    }

    function startShowcaseRotation() {
        clearInterval(rotationTimer);
        if (!isPaused && !document.hidden) {
            rotationTimer = setInterval(() => moveShowcase(1), 2000);
        }
    }

    document.getElementById('showcase-previous').addEventListener('click', () => moveShowcase(-1));
    document.getElementById('showcase-next').addEventListener('click', () => moveShowcase(1));
    showcaseToggle.addEventListener('click', () => {
        isPaused = !isPaused;
        showcaseToggle.textContent = isPaused ? 'Play' : 'Pause';
        showcaseToggle.setAttribute('aria-label', `${isPaused ? 'Resume' : 'Pause'} preview rotation`);
        startShowcaseRotation();
    });
    document.addEventListener('visibilitychange', startShowcaseRotation);
    showcaseToggle.textContent = isPaused ? 'Play' : 'Pause';
    showcaseToggle.setAttribute('aria-label', `${isPaused ? 'Resume' : 'Pause'} preview rotation`);
    startShowcaseRotation();
}

// ===== Form Handling =====
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (name && email && subject && message) {
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
    } else {
        showNotification('Please fill in all fields.', 'error');
    }
});

// ===== Notification System =====
function showNotification(message, type) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Cursor Effect (Optional Enhancement) =====
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid rgba(99, 102, 241, 0.8);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.2s ease, opacity 0.2s ease;
    display: none;
`;

document.body.appendChild(cursor);

// Only show custom cursor on desktop
if (window.innerWidth > 968) {
    cursor.style.display = 'block';
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // Enlarge cursor on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .skill-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.borderColor = 'rgba(236, 72, 153, 0.8)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = 'rgba(99, 102, 241, 0.8)';
        });
    });
}

// ===== Parallax Effect for Hero =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    const floatingCards = document.querySelectorAll('.floating-card');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    floatingCards.forEach((card, index) => {
        const speed = 0.3 + (index * 0.1);
        card.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== Initialize =====
console.log('Portfolio loaded successfully! 🚀');

// Set initial active nav link
highlightNavigation();