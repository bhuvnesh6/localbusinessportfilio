// ========================================
// RideReady Detailing - Premium JavaScript
// Modern Luxury Car Detailing Website
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== MOBILE NAVIGATION TOGGLE =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // ===== STICKY NAVBAR =====
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // ===== SCROLL PROGRESS BAR =====
    const scrollProgress = document.getElementById('scrollProgress');
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
    
    // ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger counter animation if it's a stat card
                if (entry.target.classList.contains('stat-card')) {
                    const statNumber = entry.target.querySelector('.stat-number');
                    if (statNumber && !statNumber.classList.contains('counted')) {
                        animateCounter(statNumber);
                        statNumber.classList.add('counted');
                    }
                }
            }
        });
    }, observerOptions);
    
    // Observe all elements with reveal classes
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });
    
    // Observe stat cards for counter animation
    document.querySelectorAll('.stat-card').forEach(el => {
        observer.observe(el);
    });
    
    // ===== COUNTER ANIMATION =====
    function animateCounter(element) {
        const target = parseFloat(element.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const timer = setInterval(function() {
            current += increment;
            
            if (current >= target) {
                element.textContent = target % 1 === 0 ? target : target.toFixed(1);
                clearInterval(timer);
            } else {
                element.textContent = current % 1 === 0 ? Math.floor(current) : current.toFixed(1);
            }
        }, 16);
    }
    
    // ===== REVIEWS SLIDER =====
    const reviewsSlider = document.getElementById('reviewsSlider');
    const reviewCards = reviewsSlider.querySelectorAll('.review-card');
    const sliderDots = document.getElementById('sliderDots');
    
    let currentSlide = 0;
    let slideInterval;
    
    // Create dots for mobile
    if (window.innerWidth <= 968) {
        reviewCards.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });
        
        // Initialize slider for mobile
        updateSlider();
        startAutoSlide();
    }
    
    function updateSlider() {
        if (window.innerWidth <= 968) {
            reviewCards.forEach((card, index) => {
                card.style.display = index === currentSlide ? 'block' : 'none';
            });
            
            // Update dots
            const dots = sliderDots.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        } else {
            // Show all cards on desktop
            reviewCards.forEach(card => {
                card.style.display = 'block';
            });
        }
    }
    
    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
        resetAutoSlide();
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % reviewCards.length;
        updateSlider();
    }
    
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }
    
    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }
    
    // Update slider on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 968) {
            if (sliderDots.children.length === 0) {
                reviewCards.forEach((_, index) => {
                    const dot = document.createElement('div');
                    dot.classList.add('dot');
                    if (index === currentSlide) dot.classList.add('active');
                    dot.addEventListener('click', () => goToSlide(index));
                    sliderDots.appendChild(dot);
                });
                startAutoSlide();
            }
        } else {
            clearInterval(slideInterval);
            sliderDots.innerHTML = '';
        }
        updateSlider();
    });
    
    // ===== GALLERY LIGHTBOX =====
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    // ===== BACK TO TOP BUTTON =====
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===== CONTACT FORM HANDLING =====
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const carModel = document.getElementById('carModel').value;
        const service = document.getElementById('service').value;
        
        // Create success message
        const message = `Thank you, ${name}! Your booking request for ${service} has been received. We'll contact you shortly at ${phone}.`;
        
        // Show alert (in production, this would send data to backend)
        alert(message);
        
        // Reset form
        contactForm.reset();
        
        // In a real application, you would send this data to your backend:
        /*
        fetch('/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                phone: phone,
                carModel: carModel,
                service: service,
                timestamp: new Date().toISOString()
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Success:', data);
            alert('Booking submitted successfully!');
            contactForm.reset();
        })
        .catch((error) => {
            console.error('Error:', error);
            alert('There was an error submitting your booking. Please try again.');
        });
        */
    });
    
    // ===== FORM INPUT ANIMATIONS =====
    const formInputs = document.querySelectorAll('.form-group input, .form-group select');
    
    formInputs.forEach(input => {
        // Set initial state for inputs with values
        if (input.value) {
            input.classList.add('has-value');
        }
        
        // Add class when input has value
        input.addEventListener('input', function() {
            if (this.value) {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
        
        // Add focus effect
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // ===== PERFORMANCE OPTIMIZATION =====
    // Lazy loading for images (if needed for additional images)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ===== PARALLAX EFFECT FOR HERO =====
    const heroBg = document.querySelector('.hero-bg');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // ===== SERVICE CARDS HOVER EFFECT =====
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // ===== LOADING ANIMATION =====
    // Add a subtle fade-in effect when page loads
    document.body.style.opacity = '0';
    window.addEventListener('load', function() {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    });
    
    // ===== CONSOLE EASTER EGG =====
    console.log('%c🚗 RideReady Detailing', 'font-size: 20px; font-weight: bold; color: #D4AF37;');
    console.log('%cPremium Luxury Car Detailing', 'font-size: 14px; color: #A0A0A0;');
    console.log('%cWebsite designed with excellence', 'font-size: 12px; color: #808080;');
    
    // ===== ACTIVE NAVIGATION HIGHLIGHT =====
    // Highlight current section in navigation
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    
    // ===== PREVENT FORM RESUBMISSION =====
    if (window.history.replaceState) {
        window.history.replaceState(null, null, window.location.href);
    }
    
    // ===== INITIALIZE TOOLTIPS (if needed) =====
    // Add title attributes for better accessibility
    const floatingButtons = document.querySelectorAll('.floating-call, .floating-whatsapp, .back-to-top');
    floatingButtons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            const type = button.classList.contains('floating-call') ? 'Call' : 
                        button.classList.contains('floating-whatsapp') ? 'WhatsApp' : 'Back to top';
            button.setAttribute('aria-label', type);
        }
    });
    
    // ===== TOUCH DEVICE OPTIMIZATION =====
    // Detect touch device and add class
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        
        // Disable hover effects on touch devices
        const style = document.createElement('style');
        style.textContent = `
            .touch-device .service-card:hover,
            .touch-device .gallery-item:hover img,
            .touch-device .btn:hover {
                transform: none;
            }
        `;
        document.head.appendChild(style);
    }
    
    // ===== ANALYTICS TRACKING (Placeholder) =====
    // Track button clicks for analytics
    document.querySelectorAll('.btn, .nav-link, .service-link').forEach(element => {
        element.addEventListener('click', function() {
            const action = this.textContent.trim();
            const category = this.classList.contains('btn') ? 'Button' : 
                           this.classList.contains('nav-link') ? 'Navigation' : 'Link';
            
            // In production, send to analytics service
            console.log('Track:', category, '-', action);
            
            // Example Google Analytics tracking:
            // gtag('event', 'click', {
            //     'event_category': category,
            //     'event_label': action
            // });
        });
    });
    
    // ===== DYNAMIC YEAR IN FOOTER =====
    // Update copyright year automatically
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });
    
    // ===== PRELOAD CRITICAL IMAGES =====
    // Preload hero background for better performance
    const heroImage = new Image();
    heroImage.src = 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&h=1080&fit=crop';
    
    // ===== ACCESSIBILITY ENHANCEMENTS =====
    // Add skip to content link for screen readers
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--primary);
        color: var(--dark);
        padding: 8px;
        text-decoration: none;
        z-index: 100;
    `;
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // ===== ERROR HANDLING =====
    // Global error handler
    window.addEventListener('error', function(e) {
        console.error('Error occurred:', e.message);
        // In production, send errors to logging service
    });
    
    // ===== PERFORMANCE MONITORING =====
    // Log page load time
    window.addEventListener('load', function() {
        const loadTime = performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart;
        console.log('Page loaded in:', loadTime + 'ms');
    });
    
}); // End of DOMContentLoaded

// ===== SERVICE WORKER REGISTRATION (Optional) =====
// Uncomment to enable offline capabilities
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js').then(function(registration) {
            console.log('ServiceWorker registration successful');
        }, function(err) {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}
*/
