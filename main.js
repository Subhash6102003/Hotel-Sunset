/**
 * HOTEL SUNSET - CENTRAL INTERACTION SYSTEM
 * Inspired by the minimalist, high-end interactions of HBA.com
 */

document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initHeaderScroll();
    initMobileNav();
    initHeroSlider();
    initScrollReveal();
    initPageTransitions();
    initGalleryFilters();
    initLightbox();
    initContactForm();
});

/* -------------------------------------------------------------
 * 1. CUSTOM CURSOR
 * ------------------------------------------------------------- */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const outline = document.querySelector('.custom-cursor-outline');
    
    if (!cursor || !outline) return;

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    // Animate outline with slight lag/ease
    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        
        outline.style.left = `${outlineX}px`;
        outline.style.top = `${outlineY}px`;
        
        requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Hover effect on links and buttons
    const interactiveElements = document.querySelectorAll('a, button, .btn, .gallery-item, .dot');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            outline.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            outline.classList.remove('hover');
        });
    });
}

/* -------------------------------------------------------------
 * 2. HEADER SCROLL EFFECT
 * ------------------------------------------------------------- */
function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* -------------------------------------------------------------
 * 3. MOBILE NAVIGATION TOGGLE
 * ------------------------------------------------------------- */
function initMobileNav() {
    const toggle = document.querySelector('.mobile-nav-toggle');
    const nav = document.querySelector('.nav-links');
    const lines = document.querySelectorAll('.burger-line');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        
        // Animated Burger lines
        if (nav.classList.contains('active')) {
            lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        }
    });

    // Close nav when hitting link
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        });
    });
}

/* -------------------------------------------------------------
 * 4. HERO CINEMATIC SLIDER
 * ------------------------------------------------------------- */
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;

    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    // Set auto slide interval (8 seconds)
    function startInterval() {
        slideInterval = setInterval(nextSlide, 8000);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            showSlide(index);
            startInterval();
        });
    });

    // Start
    showSlide(0);
    startInterval();
}

/* -------------------------------------------------------------
 * 5. SCROLL REVEAL ANIMATIONS
 * ------------------------------------------------------------- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        threshold: 0.1, // trigger when 10% visible
        rootMargin: '0px 0px -50px 0px' // slightly trigger before
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // only reveal once
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

/* -------------------------------------------------------------
 * 6. PAGE-TO-PAGE TRANSITIONS
 * ------------------------------------------------------------- */
function initPageTransitions() {
    const overlay = document.querySelector('.transition-overlay');
    if (!overlay) return;

    // Trigger slide-up out when loaded
    window.addEventListener('load', () => {
        overlay.style.transform = 'translateY(-100%)';
        setTimeout(() => {
            overlay.style.transition = 'none';
            overlay.style.transform = 'translateY(100%)';
            // re-enable transitions
            setTimeout(() => {
                overlay.style.transition = '';
            }, 50);
        }, 600);
    });

    const links = document.querySelectorAll('a:not([target="_blank"]):not([href^="#"]):not([href^="mailto"]):not([href^="tel"])');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#' || href === '') return;
            
            e.preventDefault();
            
            overlay.classList.add('active');
            
            setTimeout(() => {
                window.location.href = href;
            }, 600);
        });
    });
}

/* -------------------------------------------------------------
 * 7. GALLERY PORTFOLIO FILTERS
 * ------------------------------------------------------------- */
function initGalleryFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterBtns.length === 0 || galleryItems.length === 0) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from other buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                // Add simple fade scale animation out
                item.style.opacity = '0';
                item.style.transform = 'scale(0.9)';
                
                setTimeout(() => {
                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.classList.add('hidden');
                    }
                }, 300);
            });
        });
    });
}

/* -------------------------------------------------------------
 * 8. LIGHTBOX MODAL
 * ------------------------------------------------------------- */
function initLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (!lightbox) return;

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    // We only query items that are visible under filters
    let activeItems = [];
    let currentIndex = 0;

    function updateLightbox(index) {
        if (index < 0 || index >= activeItems.length) return;
        currentIndex = index;
        
        const targetItem = activeItems[currentIndex];
        const img = targetItem.querySelector('img');
        const title = targetItem.querySelector('.gallery-title').textContent;
        const cat = targetItem.querySelector('.gallery-cat').textContent;
        
        lightboxImg.src = img.src;
        lightboxCaption.innerHTML = `${title} <span style="font-size: 1rem; opacity: 0.7; font-family: var(--font-body); letter-spacing: 0.1em; display: block; margin-top: 5px;">${cat}</span>`;
    }

    // Attach click listener to gallery items
    document.addEventListener('click', (e) => {
        const galleryItem = e.target.closest('.gallery-item');
        if (!galleryItem) return;

        // Get currently visible items
        activeItems = Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
        currentIndex = activeItems.indexOf(galleryItem);
        
        updateLightbox(currentIndex);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // stop scroll
    });

    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    prevBtn.addEventListener('click', () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = activeItems.length - 1;
        updateLightbox(prevIndex);
    });

    nextBtn.addEventListener('click', () => {
        let nextIndex = (currentIndex + 1) % activeItems.length;
        updateLightbox(nextIndex);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        } else if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        }
    });
}

/* -------------------------------------------------------------
 * 9. LUXURY CONTACT & BOOKING FORM
 * ------------------------------------------------------------- */
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple elegant feedback overlay
        const btn = form.querySelector('button');
        const origText = btn.textContent;
        btn.textContent = 'TRANSMITTING RESERVATION...';
        btn.disabled = true;

        setTimeout(() => {
            // Success State
            btn.style.backgroundColor = 'var(--color-gold)';
            btn.style.color = '#000000';
            btn.textContent = 'INQUIRY SENT SECURELY';
            
            // Clear inputs
            form.reset();
            
            // Revert button after 4s
            setTimeout(() => {
                btn.style.backgroundColor = '';
                btn.style.color = '';
                btn.textContent = origText;
                btn.disabled = false;
            }, 4000);
        }, 1800);
    });
}
