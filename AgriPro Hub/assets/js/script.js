/* ==================== MOBILE MENU TOGGLE ==================== */
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navList = document.querySelector('.nav-list');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navList.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navList.classList.remove('active');
        });
    });

    // Newsletter form submission
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert('Thank you for subscribing with ' + email + '! Check your email for confirmation.');
                this.reset();
            }
        });
    }

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    document.querySelectorAll('.slide-in, .fade-in').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(element);
    });

    // Smooth anchor link scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

/* ==================== PAGE LOAD ANIMATIONS ==================== */
/* ==================== PAGE LOAD ANIMATIONS ==================== */
// Enhanced preloader: animated reveal, simulated progress, skip option, seamless transition
document.addEventListener('DOMContentLoaded', function() {
    const PRE_KEY = 'agri_preloader_skip';
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const content = preloader.querySelector('.preloader-content');
    const fill = preloader.querySelector('.progress-fill');
    const pct = preloader.querySelector('.progress-percent');
    const skipBtn = document.getElementById('preloader-skip');

    let finished = false;
    const MIN_DURATION = 5000; // desired animation time (ms)
    const MAX_DURATION = 12000; // safety cutoff
    let startTime = null;
    let raf = null;
    let windowLoaded = false;

    function setPercent(n) {
        const val = Math.max(0, Math.min(100, Math.floor(n)));
        if (fill) fill.style.width = val + '%';
        if (pct) pct.textContent = val + '%';
        if (fill) fill.setAttribute('aria-valuenow', val);
    }

    function animateProgress(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const pct = Math.min(100, (elapsed / MIN_DURATION) * 100);
        setPercent(pct);
        if (pct < 100 && elapsed < MAX_DURATION) {
            raf = requestAnimationFrame(animateProgress);
        } else {
            // At ~5s we've reached 100% (or hit MAX_DURATION). Finish the preloader.
            finishPreloader();
        }
    }

    function finishPreloader() {
        if (finished) return;
        finished = true;
        if (raf) cancelAnimationFrame(raf);
        setPercent(100);
        // animate logo final reveal
        document.body.classList.add('preloader-animate');
        // fade out and remove
        preloader.classList.add('preloader-finish');
        preloader.setAttribute('aria-hidden', 'true');
        setTimeout(() => {
            if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
        }, 700);
    }

    // Skip button: set localStorage to skip for returning visitors
    if (skipBtn) {
        skipBtn.addEventListener('click', function() {
            try { localStorage.setItem(PRE_KEY, '1'); } catch (e) {}
            finishPreloader();
        });
    }

    // If user already asked to skip, remove immediately
    try {
        if (localStorage.getItem(PRE_KEY)) {
            setTimeout(() => { finishPreloader(); }, 60);
            return;
        }
    } catch (e) {}

    // Kick off deterministic 5s progress animation
    raf = requestAnimationFrame(animateProgress);
    // Ensure logo animates in after a short delay
    setTimeout(() => document.body.classList.add('preloader-animate'), 120);

    // If page loads early, we still honor the 5s animation; however we listen
    // so we know the page is ready (not required to wait for load to finish animation).
    window.addEventListener('load', function() { windowLoaded = true; });

    // Safety: If for some reason the animation hasn't finished after MAX_DURATION, finish.
    setTimeout(() => { if (!finished) finishPreloader(); }, MAX_DURATION + 80);

});

/* ==================== CAROUSEL LOGIC ==================== */
function initCarousel(carouselId, options = {}) {
    const root = document.getElementById(carouselId);
    if (!root) return;

    const track = root.querySelector('.carousel-track');
    const slides = Array.from(root.querySelectorAll('.carousel-slide'));
    const prevBtn = root.querySelector('.carousel-btn.prev');
    const nextBtn = root.querySelector('.carousel-btn.next');
    const indicatorsWrap = root.querySelector('.carousel-indicators');

    let current = 0;
    let interval = null;
    const delay = options.delay || 4000;

    function buildIndicators() {
        slides.forEach((s, i) => {
            const btn = document.createElement('button');
            btn.setAttribute('aria-label', 'Go to slide ' + (i + 1));
            btn.dataset.index = i;
            btn.addEventListener('click', () => goTo(i));
            indicatorsWrap.appendChild(btn);
        });
        updateIndicators();
    }

    function updateIndicators() {
        const btns = indicatorsWrap.querySelectorAll('button');
        btns.forEach(b => b.classList.remove('active'));
        const active = btns[current];
        if (active) active.classList.add('active');
    }

    function goTo(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        current = index;
        track.style.transform = `translateX(-${index * 100}%)`;
        updateIndicators();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function start() {
        stop();
        interval = setInterval(next, delay);
    }
    function stop() { if (interval) { clearInterval(interval); interval = null; } }

    // events
    if (nextBtn) nextBtn.addEventListener('click', () => { next(); start(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prev(); start(); });

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { prev(); start(); }
        if (e.key === 'ArrowRight') { next(); start(); }
    });

    // build indicators and start autoplay
    buildIndicators();
    goTo(0);
    start();
}

document.addEventListener('DOMContentLoaded', function() {
    initCarousel('productCarousel', { delay: 4500 });
});

/* ==================== UTILITY FUNCTIONS ==================== */

// Function to validate email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Function to add ripple effect to buttons
function addRippleEffect(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

// Add ripple effect to all buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', addRippleEffect);
});

console.log('AgriPro Hub - Website loaded successfully!');
