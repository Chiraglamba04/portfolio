/**
 * Chirag Lamba - Portfolio Website JS
 * Interactivity: Navbar scrolling, active menu observing, mobile drawer toggles,
 * stats animation on viewport entry, and local-storage backed contact form.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Navigation Header Scroll Effect
    // ==========================================
    const navbar = document.getElementById('navbar');
    
    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Run once on load in case page is already scrolled


    // ==========================================
    // 2. Mobile Navigation Toggle Menu
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const toggleMobileMenu = () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        // Prevent body scrolling when mobile menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    };

    mobileToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking on any link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });


    // ==========================================
    // 3. Active Section Link Tracking (Observer)
    // ==========================================
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies main center portion
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    const sectionObserver = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => sectionObserver.observe(section));


    // ==========================================
    // 4. Quick Stats Counter Animation
    // ==========================================
    const statsSection = document.querySelector('.stats-banner');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const startCounterAnimation = () => {
        statNumbers.forEach(stat => {
            const targetString = stat.getAttribute('data-target');
            const isFloat = targetString.includes('.');
            const target = parseFloat(targetString);
            
            let current = 0;
            const duration = 1500; // 1.5 seconds
            const stepTime = 15; // update every 15ms
            const steps = duration / stepTime;
            const increment = target / steps;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                if (isFloat) {
                    stat.textContent = current.toFixed(1);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, stepTime);
        });
    };

    // Trigger animation when stats section enters viewport
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                startCounterAnimation();
                animated = true;
                statsObserver.unobserve(entry.target); // Trigger only once
            }
        });
    }, { threshold: 0.1 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    // ==========================================
    // 5. Contact Form Handler & Validation
    // ==========================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const submitBtn = document.getElementById('form-submit-button');
    const statusMsg = document.getElementById('form-status-message');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                showFormStatus('Please fill in all details.', 'error');
                return;
            }
            
            // Disable button during submit
            submitBtn.disabled = true;
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            
            // Simulate API call / Email sending
            setTimeout(() => {
                // Store in local storage for demonstration
                const submissions = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
                submissions.push({
                    name,
                    email,
                    subject,
                    message,
                    timestamp: new Date().toISOString()
                });
                localStorage.setItem('contact_submissions', JSON.stringify(submissions));
                
                // Show success status
                showFormStatus('Thank you! Your message was sent successfully.', 'success');
                contactForm.reset();
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 1200);
        });
    }

    const showFormStatus = (text, type) => {
        statusMsg.textContent = text;
        statusMsg.className = `form-status-msg ${type}`;
        
        // Auto clear message after 5 seconds if success
        if (type === 'success') {
            setTimeout(() => {
                statusMsg.textContent = '';
                statusMsg.className = 'form-status-msg';
            }, 5000);
        }
    };


    // ==========================================
    // 6. Dynamic Particle Glow/Hover Interactions
    // ==========================================
    // Adjust background glowing blobs slightly with mouse movement for premium interactive feel
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const glow1 = document.querySelector('.blob-glow-1');
        const glow2 = document.querySelector('.blob-glow-2');
        
        if (glow1) {
            glow1.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
        }
        if (glow2) {
            glow2.style.transform = `translate(${x * -30}px, ${y * -30}px)`;
        }
    });

    // ==========================================
    // 7. Scroll Reveal Animations
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    
    revealElements.forEach(element => revealObserver.observe(element));

});
