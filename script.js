document.addEventListener('DOMContentLoaded', () => {
    const navbar    = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu   = document.getElementById('navMenu');

    // ── Utility: Scroll to a section by ID ──────────────────
    function scrollToSection(id) {
        const target = document.getElementById(id);
        if (!target) return;
        const navH = navbar ? navbar.offsetHeight : 70;
        const y = target.getBoundingClientRect().top + window.pageYOffset - navH - 10;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }

    // ── Mobile Menu ──────────────────────────────────────────
    function openMenu() {
        hamburger.classList.add('active');
        navMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.blur();
    }

    hamburger.addEventListener('click', () => {
        navMenu.classList.contains('open') ? closeMenu() : openMenu();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeMenu();
    });

    // ── Nav Links: Close menu → scroll to section ────────────
    // We attach directly to each nav link inside the menu
    navMenu.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopImmediatePropagation();

            const sectionId = this.getAttribute('href').replace('#', '');

            // 1. Close the menu
            closeMenu();

            // 2. After body overflow is restored, scroll
            setTimeout(() => scrollToSection(sectionId), 100);
        });
    });

    // Also handle anchor links elsewhere (hero buttons etc.)
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        if (!navMenu.contains(link)) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const sectionId = this.getAttribute('href').replace('#', '');
                if (sectionId) scrollToSection(sectionId);
            });
        }
    });

    // ── Sticky Navbar ────────────────────────────────────────
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // ── Scroll Reveal ────────────────────────────────────────
    const reveals = document.querySelectorAll('.scroll-reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
        reveals.forEach(el => observer.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('visible'));
    }

    // ── FAQ Accordion ────────────────────────────────────────
    document.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const item   = btn.parentElement;
            const isOpen = item.classList.contains('active');
            document.querySelectorAll('.faq-item.active').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ── Form Submit ──────────────────────────────────────────
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const orig = btn.innerHTML;
            btn.innerHTML = '<span>Sending...</span>';
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = '<span>✓ Appointment Requested!</span>';
                btn.style.background = '#059669';
                setTimeout(() => {
                    btn.innerHTML = orig;
                    btn.disabled  = false;
                    btn.style.background = '';
                    form.reset();
                }, 2500);
            }, 1200);
        });
    }
});
