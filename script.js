document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY NAVBAR & ACTIVE NAVIGATION LINK TOGGLE
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');

    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    const highlightNavLink = () => {
        let currentSectionId = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', () => {
        handleNavbarScroll();
        highlightNavLink();
    });
    
    // Initial check
    handleNavbarScroll();
    highlightNavLink();

    /* ==========================================================================
       2. MOBILE HAMBURGER DRAWER MENU
       ========================================================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navItems = document.querySelectorAll('.nav-item');

    const toggleMobileMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    const closeMobileMenu = () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    };

    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Close menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', closeMobileMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            closeMobileMenu();
        }
    });

    /* ==========================================================================
       3. MOUSE FOLLOW GLOW EFFECT
       ========================================================================== */
    const mouseGlow = document.getElementById('mouseGlow');
    
    if (mouseGlow && window.innerWidth > 1024) {
        document.addEventListener('mousemove', (e) => {
            // Smoothly move the glow to mouse coordinates
            mouseGlow.style.left = `${e.clientX}px`;
            mouseGlow.style.top = `${e.clientY}px`;
        });
    }

    /* ==========================================================================
       4. HERO FLOATING PARTICLES GENERATOR
       ========================================================================== */
    const particlesContainer = document.getElementById('particles-container');
    
    if (particlesContainer) {
        const particleCount = 20;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('hero-particle');
            
            // Randomize styling
            const size = Math.random() * 5 + 2; // 2px to 7px
            const left = Math.random() * 100; // 0% to 100%
            const delay = Math.random() * 8; // 0s to 8s
            const duration = Math.random() * 6 + 6; // 6s to 12s
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            
            particlesContainer.appendChild(particle);
        }
    }

    /* ==========================================================================
       5. SCROLL TRIGGERED REVEAL ANIMATIONS
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right');

    const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealOnScrollObserver.observe(el));

    /* ==========================================================================
       6. STATISTICS COUNTER ANIMATION
       ========================================================================== */
    const counterElements = document.querySelectorAll('[data-counter]');

    const animateCounters = (card) => {
        const valueSpan = card.querySelector('.num, .strip-val');
        if (!valueSpan) return;

        const target = parseInt(card.getAttribute('data-counter'), 10);
        const duration = 2000; // 2 seconds
        const stepTime = Math.max(Math.floor(duration / target), 15);
        let current = 0;
        const increment = target > 100 ? Math.ceil(target / 60) : 1;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            // Append rating symbol if it is customer rating card
            if (card.querySelector('.stat-label') && card.querySelector('.stat-label').textContent.includes('RATING')) {
                valueSpan.textContent = current + '★';
            } else if (card.classList.contains('strip-item')) {
                valueSpan.textContent = current + '+';
            } else {
                valueSpan.textContent = current;
            }
        }, stepTime);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                animateCounters(element);
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.5
    });

    counterElements.forEach(el => counterObserver.observe(el));

    /* ==========================================================================
       7. PORTFOLIO FILTER FUNCTIONALITY
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                // Add simple fade transition class
                item.style.opacity = '0';
                item.style.transform = 'scale(0.9) translateY(15px)';

                setTimeout(() => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.classList.remove('hide');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        item.classList.add('hide');
                    }
                }, 400);
            });
        });
    });

    /* ==========================================================================
       8. TESTIMONIALS SLIDER CAROUSEL
       ========================================================================== */
    const testimonialSlider = document.getElementById('testimonialSlider');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    
    let currentSlide = 0;
    const totalSlides = testimonialSlides.length;
    let autoSlideInterval;

    const updateSliderPosition = () => {
        testimonialSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update dots
        testimonialDots.forEach(dot => dot.classList.remove('active'));
        if(testimonialDots[currentSlide]) {
            testimonialDots[currentSlide].classList.add('active');
        }
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSliderPosition();
    };

    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSliderPosition();
    };

    if (testimonialSlider && totalSlides > 0) {
        // Event listeners
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        testimonialDots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                currentSlide = parseInt(e.target.getAttribute('data-index'), 10);
                updateSliderPosition();
                resetAutoSlide();
            });
        });

        // Swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        testimonialSlider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        testimonialSlider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        const handleSwipe = () => {
            if (touchStartX - touchEndX > 50) {
                nextSlide();
                resetAutoSlide();
            }
            if (touchEndX - touchStartX > 50) {
                prevSlide();
                resetAutoSlide();
            }
        };

        // Auto slide setup
        const startAutoSlide = () => {
            autoSlideInterval = setInterval(nextSlide, 6000); // Change slide every 6 seconds
        };

        const resetAutoSlide = () => {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        };

        startAutoSlide();
    }

    /* ==========================================================================
       9. FORM BOOKING REQUEST SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form fields (mock processing)
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            // Submit Button loading animation
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Processing Request <i class="fa-solid fa-circle-notch fa-spin"></i>';

            // Simulate server network delay
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;

                // Set status response style
                formStatus.className = 'form-status success';
                formStatus.innerHTML = `<strong>Success!</strong> Thank you, ${name}. Your booking request for the <strong>${service.toUpperCase()}</strong> has been submitted. Our creative director will call you at ${phone} or email you shortly.`;
                
                // Clear input elements
                contactForm.reset();

                // Clear message after 10 seconds
                setTimeout(() => {
                    formStatus.innerHTML = '';
                    formStatus.className = 'form-status';
                }, 10000);

            }, 1800);
        });
    }

    /* ==========================================================================
       10. BACK TO TOP BUTTON LOGIC
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================================
       11. PREMIUM BUTTON RIPPLE EFFECT
       ========================================================================== */
    const rippleButtons = document.querySelectorAll('.btn-ripple');

    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    /* ==========================================================================
       12. SUPER-PREMIUM LUXURY CUSTOM CURSOR INTERACTION
       ========================================================================== */
    const cursorDot = document.getElementById('customCursor');
    const cursorFollower = document.getElementById('customCursorFollower');

    if (cursorDot && cursorFollower && window.innerWidth > 1024) {
        let mouseX = 0;
        let mouseY = 0;
        let followerX = 0;
        let followerY = 0;
        const speed = 0.15; // Smooth interpolation speed (inertia)

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instantly position the tiny center dot
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        // Request animation frame for smooth inertia follower circle
        const updateFollowerPosition = () => {
            followerX += (mouseX - followerX) * speed;
            followerY += (mouseY - followerY) * speed;

            cursorFollower.style.left = `${followerX}px`;
            cursorFollower.style.top = `${followerY}px`;

            requestAnimationFrame(updateFollowerPosition);
        };
        requestAnimationFrame(updateFollowerPosition);

        // Hover effect expand state on interactive elements
        const interactiveElements = document.querySelectorAll(
            'a, button, select, input, textarea, .filter-btn, .btn, .slide-nav-btn, .dot, .logo-link, .portfolio-item'
        );

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('hover');
                cursorFollower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('hover');
                cursorFollower.classList.remove('hover');
            });
        });

        // Hide cursors when mouse leaves browser window
        document.addEventListener('mouseleave', () => {
            cursorDot.style.opacity = '0';
            cursorFollower.style.opacity = '0';
        });
        document.addEventListener('mouseenter', () => {
            cursorDot.style.opacity = '1';
            cursorFollower.style.opacity = '1';
        });
    }
});
