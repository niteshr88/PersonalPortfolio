// Theme Management
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        let isDark = false;

        themeToggle.addEventListener('click', () => {
            isDark = !isDark;
            document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
            themeIcon.textContent = isDark ? '☀️' : '🌙';
            
            gsap.to('body', {
                duration: 0.3,
                ease: "power2.out"
            });
        });

        // Mobile Menu Toggle
        const mobileToggle = document.getElementById('mobileToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        let menuOpen = false;

        mobileToggle.addEventListener('click', () => {
            menuOpen = !menuOpen;
            mobileMenu.classList.toggle('active');
            
            gsap.to('.menu-line:nth-child(1)', {
                duration: 0.3,
                rotation: menuOpen ? 45 : 0,
                y: menuOpen ? 6 : 0
            });
            gsap.to('.menu-line:nth-child(2)', {
                duration: 0.3,
                opacity: menuOpen ? 0 : 1
            });
            gsap.to('.menu-line:nth-child(3)', {
                duration: 0.3,
                rotation: menuOpen ? -45 : 0,
                y: menuOpen ? -6 : 0
            });
        });

        // Close mobile menu when clicking links
        document.querySelectorAll('.mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                menuOpen = false;
                mobileMenu.classList.remove('active');
                gsap.to('.menu-line', {duration: 0.3, rotation: 0, y: 0, opacity: 1});
            });
        });

        // Load Profile Image
        window.addEventListener('load', async () => {
            try {
                const imageData = await window.fs.readFile('./profile1.jpeg');
                const blob = new Blob([imageData], { type: 'image/jpeg' });
                const imageUrl = URL.createObjectURL(blob);
                document.getElementById('profileImage').src = imageUrl;
            } catch (error) {
                const profileImg = document.getElementById('profileImage');
                profileImg.style.display = 'none';
                document.getElementById('profilePic').innerHTML = `
                    <div style="width: 100%; height: 100%; border-radius: 50%; 
                    background: linear-gradient(135deg, #6366f1, #8b5cf6); display: flex; align-items: center; 
                    justify-content: center; font-size: 5rem; color: white; border: 4px solid rgba(255, 255, 255, 0.9); 
                    font-weight: 800;"><img src="./profile1.jpeg" id="profileImage" alt="Nitesh Kumar" /></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                `;
            }

            // Hide loading screen
            setTimeout(() => {
                gsap.to('#loadingScreen', {
                    duration: 0.8,
                    opacity: 0,
                    ease: "power2.out",
                    onComplete: () => {
                        document.getElementById('loadingScreen').style.display = 'none';
                    }
                });
            }, 1500);
        });

        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger, TextPlugin);

        // Scroll Progress Bar
        ScrollTrigger.create({
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
                gsap.to('#scrollProgress', {
                    duration: 0.1,
                    width: `${self.progress * 100}%`
                });
            }
        });

        // Enhanced Page Load Animations
        gsap.set(".hero-content > *", {y: 100, opacity: 0});
        gsap.set(".nav-container", {y: -100, opacity: 0});

        const tl = gsap.timeline({delay: 1.8});
        tl.to(".nav-container", {duration: 1, y: 0, opacity: 1, ease: "power3.out"})
          .to(".profile-pic", {duration: 1.5, scale: 1, opacity: 1, ease: "back.out(1.7)"}, "-=0.5")
          .to(".hero-content h1", {duration: 1.2, y: 0, opacity: 1, ease: "power3.out"}, "-=0.8")
          .to(".hero-content .subtitle", {duration: 1, y: 0, opacity: 1, ease: "power3.out"}, "-=0.6")
          .to(".hero-content p", {duration: 0.8, y: 0, opacity: 1, ease: "power3.out"}, "-=0.4")
          .to(".cta-button", {duration: 0.8, y: 0, opacity: 1, scale: 1, ease: "back.out(1.7)"}, "-=0.2");

        // Enhanced typing effect
        gsap.set("#heroTitle", {text: ""});
        gsap.to("#heroTitle", {
            duration: 2.5,
            text: "Creative Developer",
            ease: "none",
            delay: 2.5
        });

        // Advanced Profile Picture Interactions
        const profilePic = document.getElementById('profilePic');
        
        profilePic.addEventListener('mousemove', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 8;
            const rotateY = (centerX - x) / 8;
            
            gsap.to("#profileImage, #profilePic > div", {
                duration: 0.3,
                rotationX: rotateX,
                rotationY: rotateY,
                transformPerspective: 1000,
                ease: "power2.out"
            });
        });

        profilePic.addEventListener('mouseleave', () => {
            gsap.to("#profileImage, #profilePic > div", {
                duration: 0.5,
                rotationX: 0,
                rotationY: 0,
                ease: "power2.out"
            });
        });

        // Magnetic effect for interactive elements
        document.querySelectorAll('.cta-button, .project-card, .skill-card, .social-link').forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                gsap.to(element, {
                    duration: 0.3,
                    x: x * 0.1,
                    y: y * 0.1,
                    ease: "power2.out"
                });
            });
            
            element.addEventListener('mouseleave', () => {
                gsap.to(element, {
                    duration: 0.5,
                    x: 0,
                    y: 0,
                    ease: "power2.out"
                });
            });
        });

        // Navbar scroll effects
        ScrollTrigger.create({
            trigger: "body",
            start: "100px top",
            onEnter: () => {
                document.getElementById('navbar').classList.add('scrolled');
            },
            onLeaveBack: () => {
                document.getElementById('navbar').classList.remove('scrolled');
            }
        });

        // Enhanced section animations
        gsap.utils.toArray(".fade-in").forEach((section) => {
            gsap.fromTo(section, 
                {
                    opacity: 0,
                    y: 100,
                    scale: 0.95
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 80%",
                        end: "bottom 20%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // Animated counters for stats
        ScrollTrigger.create({
            trigger: ".about-stats",
            start: "top 80%",
            onEnter: () => {
                document.querySelectorAll('.stat-number').forEach(counter => {
                    const target = parseInt(counter.dataset.target);
                    gsap.fromTo(counter, 
                        { textContent: 0 },
                        {
                            textContent: target,
                            duration: 2,
                            ease: "power2.out",
                            snap: { textContent: 1 },
                            stagger: 0.2
                        }
                    );
                });
            }
        });

        // Skills progress bars animation
        ScrollTrigger.create({
            trigger: ".skills-grid",
            start: "top 80%",
            onEnter: () => {
                gsap.fromTo(".skill-card", 
                    {
                        opacity: 0,
                        y: 80,
                        rotationX: 45,
                        scale: 0.8
                    },
                    {
                        opacity: 1,
                        y: 0,
                        rotationX: 0,
                        scale: 1,
                        duration: 1,
                        stagger: 0.2,
                        ease: "back.out(1.7)",
                        onComplete: () => {
                            // Animate progress bars
                            document.querySelectorAll('.progress-fill').forEach(bar => {
                                const progress = bar.dataset.progress;
                                gsap.to(bar, {
                                    duration: 1.5,
                                    transform: `translateX(-${100 - progress}%)`,
                                    ease: "power2.out",
                                    delay: 0.3
                                });
                            });
                        }
                    }
                );
            }
        });

        // Projects 3D animation
        ScrollTrigger.create({
            trigger: ".projects-grid",
            start: "top 80%",
            onEnter: () => {
                gsap.fromTo(".project-card", 
                    {
                        opacity: 0,
                        rotationY: 90,
                        z: -200,
                        scale: 0.8
                    },
                    {
                        opacity: 1,
                        rotationY: 0,
                        z: 0,
                        scale: 1,
                        duration: 1.5,
                        stagger: 0.3,
                        ease: "power3.out"
                    }
                );
            }
        });

        // Enhanced card hover effects
        document.querySelectorAll('.skill-card, .project-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    duration: 0.4,
                    y: -20,
                    rotationX: 8,
                    rotationY: 5,
                    boxShadow: "0 30px 80px rgba(99, 102, 241, 0.2)",
                    ease: "power2.out"
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    duration: 0.5,
                    y: 0,
                    rotationX: 0,
                    rotationY: 0,
                    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.08)",
                    ease: "power2.out"
                });
            });
        });

        // Enhanced cursor
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        
        gsap.set([cursor, follower], {xPercent: -50, yPercent: -50});

        let mouseX = 0, mouseY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            gsap.to(cursor, {duration: 0.1, x: mouseX, y: mouseY});
            gsap.to(follower, {duration: 0.3, x: mouseX, y: mouseY});
        });

        // Cursor hover effects
        document.querySelectorAll('a, button, .skill-card, .project-card, .contact-card').forEach(element => {
            element.addEventListener('mouseenter', () => {
                gsap.to(cursor, {duration: 0.3, scale: 2, backgroundColor: "#f59e0b"});
                gsap.to(follower, {duration: 0.3, scale: 1.8, borderColor: "#f59e0b", borderWidth: "3px"});
            });
            
            element.addEventListener('mouseleave', () => {
                gsap.to(cursor, {duration: 0.3, scale: 1, backgroundColor: "#6366f1"});
                gsap.to(follower, {duration: 0.3, scale: 1, borderColor: "#6366f1", borderWidth: "2px"});
            });
        });

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    gsap.to(window, {
                        duration: 1.5,
                        scrollTo: {y: target, offsetY: 100},
                        ease: "power3.inOut"
                    });
                }
            });
        });

        // Enhanced form submission
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = e.target.querySelector('.submit-btn');
            const btnText = btn.querySelector('span');
            const originalText = btnText.textContent;
            
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.5);
                width: 0;
                height: 0;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                pointer-events: none;
            `;
            btn.appendChild(ripple);
            
            gsap.to(ripple, {
                duration: 0.6,
                width: 200,
                height: 200,
                opacity: 0,
                ease: "power2.out",
                onComplete: () => ripple.remove()
            });
            
            // Button animation sequence
            const buttonTl = gsap.timeline();
            buttonTl.to(btn, {
                duration: 0.3,
                scale: 0.95,
                backgroundColor: "#8b5cf6"
            })
            .to(btnText, {
                duration: 0.2,
                text: "Sending...",
                ease: "none"
            })
            .to(btn, {
                duration: 2,
                rotation: 360,
                ease: "power2.out"
            })
            .to(btn, {
                duration: 0.4,
                scale: 1.05,
                backgroundColor: "#10b981",
                ease: "back.out(1.7)"
            })
            .to(btnText, {
                duration: 0.2,
                text: "Message Sent! ✓",
                ease: "none"
            })
            .to(btn, {
                duration: 0.5,
                delay: 2,
                scale: 1,
                backgroundColor: "",
                rotation: 0,
                onComplete: () => {
                    btnText.textContent = originalText;
                    btn.disabled = false;
                    e.target.reset();
                }
            });
            
            btn.disabled = true;
        });

        // Parallax effects
        gsap.utils.toArray([".hero-content", ".bg-orbs"]).forEach((element, i) => {
            gsap.to(element, {
                yPercent: -30 * (i + 1),
                ease: "none",
                scrollTrigger: {
                    trigger: element,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });
        });

        // Section reveal animations
        gsap.utils.toArray(".section-title").forEach(title => {
            gsap.fromTo(title,
                {
                    opacity: 0,
                    y: 80,
                    scale: 0.8
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: title,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // Contact cards entrance animation
        ScrollTrigger.create({
            trigger: ".contact-cards",
            start: "top 85%",
            onEnter: () => {
                gsap.fromTo(".contact-card",
                    {
                        opacity: 0,
                        y: 60,
                        rotation: 10,
                        scale: 0.8
                    },
                    {
                        opacity: 1,
                        y: 0,
                        rotation: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: "back.out(1.7)"
                    }
                );
            }
        });

        // Social links enhanced animation
        ScrollTrigger.create({
            trigger: "footer",
            start: "top 90%",
            onEnter: () => {
                gsap.fromTo(".social-link",
                    {
                        opacity: 0,
                        y: 50,
                        rotation: 180,
                        scale: 0
                    },
                    {
                        opacity: 1,
                        y: 0,
                        rotation: 0,
                        scale: 1,
                        duration: 1,
                        stagger: 0.1,
                        ease: "back.out(2)"
                    }
                );
            }
        });

        // Floating animation for hero
        gsap.to(".hero-content", {
            y: -15,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });

        // Continuous CTA button pulse
        gsap.to(".cta-button", {
            scale: 1.05,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });

        // Background orbs animation
        gsap.to(".orb", {
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: "none",
            stagger: 5
        });

        // Advanced text animations
        gsap.utils.toArray(".about-text p").forEach((p, i) => {
            gsap.fromTo(p,
                {
                    opacity: 0,
                    x: i % 2 === 0 ? -100 : 100,
                    rotationY: 45
                },
                {
                    opacity: 1,
                    x: 0,
                    rotationY: 0,
                    duration: 1.2,
                    delay: i * 0.3,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: p,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // Form field focus animations
        document.querySelectorAll('.form-control').forEach(input => {
            input.addEventListener('focus', () => {
                gsap.to(input.parentElement, {
                    duration: 0.3,
                    scale: 1.02,
                    ease: "power2.out"
                });
            });
            
            input.addEventListener('blur', () => {
                gsap.to(input.parentElement, {
                    duration: 0.3,
                    scale: 1,
                    ease: "power2.out"
                });
            });
        });

        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Page transition effect
        window.addEventListener('beforeunload', () => {
            gsap.to("body", {
                opacity: 0,
                duration: 0.5,
                ease: "power2.out"
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menuOpen) {
                mobileToggle.click();
            }
        });

        // Logo click effect
        document.querySelector('.logo').addEventListener('click', () => {
            gsap.to(window, {
                duration: 1.5,
                scrollTo: {y: 0},
                ease: "power3.inOut"
            });
        });

        // Add subtle animations to tech tags
        ScrollTrigger.create({
            trigger: ".projects-grid",
            start: "top 70%",
            onEnter: () => {
                gsap.fromTo(".tech-tag",
                    {
                        opacity: 0,
                        scale: 0,
                        rotation: 180
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        rotation: 0,
                        duration: 0.6,
                        stagger: 0.05,
                        ease: "back.out(1.7)",
                        delay: 0.8
                    }
                );
            }
        });

        // Enhanced profile picture particles
        gsap.to(".particle", {
            scale: 1.5,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            stagger: 0.3
        });

        // Scroll-triggered background color shifts
        ScrollTrigger.create({
            trigger: "#skills",
            start: "top center",
            end: "bottom center",
            onEnter: () => {
                gsap.to(":root", {
                    duration: 1,
                    "--gradient-bg": "linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)",
                    ease: "power2.out"
                });
            },
            onLeave: () => {
                gsap.to(":root", {
                    duration: 1,
                    "--gradient-bg": "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
                    ease: "power2.out"
                });
            },
            onEnterBack: () => {
                gsap.to(":root", {
                    duration: 1,
                    "--gradient-bg": "linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)",
                    ease: "power2.out"
                });
            },
            onLeaveBack: () => {
                gsap.to(":root", {
                    duration: 1,
                    "--gradient-bg": "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
                    ease: "power2.out"
                });
            }
        });

        // Mouse trail effect
        let mouseTrail = [];
        const trailLength = 10;

        document.addEventListener('mousemove', (e) => {
            mouseTrail.push({x: e.clientX, y: e.clientY});
            if (mouseTrail.length > trailLength) {
                mouseTrail.shift();
            }
            
            mouseTrail.forEach((point, index) => {
                const trailDot = document.createElement('div');
                trailDot.style.cssText = `
                    position: fixed;
                    width: ${4 - index * 0.3}px;
                    height: ${4 - index * 0.3}px;
                    background: rgba(99, 102, 241, ${0.8 - index * 0.08});
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9997;
                    left: ${point.x}px;
                    top: ${point.y}px;
                    transform: translate(-50%, -50%);
                `;
                document.body.appendChild(trailDot);
                
                gsap.to(trailDot, {
                    duration: 0.5,
                    opacity: 0,
                    scale: 0,
                    ease: "power2.out",
                    onComplete: () => trailDot.remove()
                });
            });
        });

        // Performance optimization
        gsap.ticker.fps(60);
        
        // Add some Easter eggs
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'D') {
                // Developer mode easter egg
                gsap.to('body', {
                    duration: 0.5,
                    filter: 'hue-rotate(180deg)',
                    yoyo: true,
                    repeat: 1
                });
            }
        });

        // Logo hover effect
        document.querySelector('.logo').addEventListener('mouseenter', () => {
            gsap.to('.logo', {
                duration: 0.5,
                backgroundImage: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)",
                ease: "power2.out"
            });
        });

        document.querySelector('.logo').addEventListener('mouseleave', () => {
            gsap.to('.logo', {
                duration: 0.5,
                backgroundImage: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                ease: "power2.out"
            });
        });

        // Initialize animations after page load
        window.addEventListener('load', () => {
            // Start the main timeline
            gsap.set("body", {visibility: "visible"});
            
            // Add some randomness to floating elements
            gsap.utils.toArray(".particle").forEach(particle => {
                gsap.to(particle, {
                    duration: gsap.utils.random(6, 12),
                    rotation: 360,
                    repeat: -1,
                    ease: "none"
                });
            });
        });