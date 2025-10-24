// QuantumFlow AI - Main JavaScript File

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeParticles();
    initializeBusinessTypeSelector();
    initializeFeatureCards();
    initializeDemoSimulator();
    initializeTestimonialCarousel();
    initializeScrollAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // Sticky navigation with blur effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('sticky-nav');
        } else {
            navbar.classList.remove('sticky-nav');
        }
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Smooth scrolling for anchor links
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
}

// Particle background effect
function initializeParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    let particles = [];
    let mouseX = 0;
    let mouseY = 0;

    new p5((p) => {
        p.setup = () => {
            const canvas = p.createCanvas(window.innerWidth, window.innerHeight);
            canvas.parent('particles-canvas');
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-1, 1),
                    vy: p.random(-1, 1),
                    size: p.random(2, 6),
                    opacity: p.random(0.3, 0.8)
                });
            }
        };

        p.draw = () => {
            p.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                // Move particles
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Mouse interaction
                const distance = p.dist(mouseX, mouseY, particle.x, particle.y);
                if (distance < 100) {
                    particle.opacity = p.map(distance, 0, 100, 1, 0.3);
                } else {
                    particle.opacity = p.lerp(particle.opacity, 0.5, 0.02);
                }
                
                // Draw particle
                p.fill(255, 255, 255, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
            });
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const distance = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (distance < 80) {
                        p.stroke(255, 255, 255, (1 - distance / 80) * 100);
                        p.strokeWeight(1);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };

        p.windowResized = () => {
            p.resizeCanvas(window.innerWidth, window.innerHeight);
        };

        p.mouseMoved = () => {
            mouseX = p.mouseX;
            mouseY = p.mouseY;
        };
    });
}

// Business Type Selector functionality
function initializeBusinessTypeSelector() {
    const businessTypes = document.querySelectorAll('.business-type-card');
    const businessContent = document.getElementById('business-content');
    const solutionContent = document.getElementById('solution-content');

    const businessData = {
        retail: {
            title: "Retail Store Solutions",
            description: "Perfect for clothing stores, gift shops, and general retail businesses",
            features: [
                "Fast checkout for high-volume sales",
                "Inventory tracking for multiple variants",
                "Customer loyalty programs",
                "Seasonal product management"
            ],
            benefits: [
                "70% faster checkout process",
                "Reduce stockouts by 95%",
                "Increase customer retention by 40%",
                "Real-time inventory updates"
            ],
            roi: "340% annual ROI"
        },
        restaurant: {
            title: "Restaurant & Cafe Solutions",
            description: "Optimized for food service businesses with table management",
            features: [
                "Table-based ordering system",
                "Menu item customization",
                "Kitchen order routing",
                "Split billing capabilities"
            ],
            benefits: [
                "50% faster order processing",
                "Reduce order errors by 90%",
                "Improve table turnover rate",
                "Streamlined kitchen operations"
            ],
            roi: "280% annual ROI"
        },
        wholesale: {
            title: "Wholesale & Distribution",
            description: "Built for B2B operations with complex pricing structures",
            features: [
                "Tiered pricing management",
                "Bulk order processing",
                "Customer credit management",
                "Purchase order tracking"
            ],
            benefits: [
                "80% reduction in pricing errors",
                "Automated bulk discounts",
                "Streamlined order fulfillment",
                "Enhanced customer management"
            ],
            roi: "420% annual ROI"
        },
        service: {
            title: "Service Business Solutions",
            description: "Ideal for service-based businesses with appointment scheduling",
            features: [
                "Appointment booking system",
                "Service package management",
                "Staff scheduling",
                "Client history tracking"
            ],
            benefits: [
                "60% improved scheduling efficiency",
                "Reduce no-shows by 50%",
                "Better resource allocation",
                "Enhanced client relationships"
            ],
            roi: "250% annual ROI"
        },
        pharmacy: {
            title: "Pharmacy Solutions",
            description: "Specialized for pharmaceutical retail with prescription tracking",
            features: [
                "Prescription management",
                "Batch tracking for medications",
                "Expiry date monitoring",
                "Regulatory compliance tools"
            ],
            benefits: [
                "99.9% prescription accuracy",
                "Automated expiry alerts",
                "Streamlined compliance reporting",
                "Enhanced patient safety"
            ],
            roi: "380% annual ROI"
        },
        electronics: {
            title: "Electronics Store Solutions",
            description: "Perfect for tech retailers with warranty and serial tracking",
            features: [
                "Serial number tracking",
                "Warranty management",
                "Product activation tracking",
                "Technical support integration"
            ],
            benefits: [
                "100% serial number accuracy",
                "Automated warranty tracking",
                "Reduced product returns",
                "Improved customer support"
            ],
            roi: "320% annual ROI"
        },
        grocery: {
            title: "Grocery Store Solutions",
            description: "Built for high-volume food retail with perishable goods management",
            features: [
                "Perishable goods tracking",
                "Weight-based pricing",
                "Bulk item management",
                "Supplier integration"
            ],
            benefits: [
                "Reduce food waste by 30%",
                "Faster checkout for bulk items",
                "Real-time stock monitoring",
                "Improved supplier relations"
            ],
            roi: "290% annual ROI"
        },
        boutique: {
            title: "Boutique Solutions",
            description: "Tailored for high-end retail with personalized customer service",
            features: [
                "Personal shopper integration",
                "VIP customer tracking",
                "Style preference management",
                "Exclusive product launches"
            ],
            benefits: [
                "Personalized customer experience",
                "Increased VIP retention",
                "Better inventory curation",
                "Enhanced brand loyalty"
            ],
            roi: "360% annual ROI"
        }
    };

    businessTypes.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active state from all cards
            businessTypes.forEach(c => c.classList.remove('ring-2', 'ring-teal-500', 'bg-teal-50'));
            
            // Add active state to clicked card
            card.classList.add('ring-2', 'ring-teal-500', 'bg-teal-50');
            
            const businessType = card.dataset.business;
            const data = businessData[businessType];
            
            // Update business content
            businessContent.innerHTML = `
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-gray-800 mb-2">${data.title}</h3>
                    <p class="text-gray-600">${data.description}</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${data.features.map(feature => `
                        <div class="flex items-center">
                            <svg class="w-5 h-5 text-teal-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                            </svg>
                            <span class="text-gray-700">${feature}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            
            // Update solution content
            solutionContent.innerHTML = `
                ${data.benefits.map((benefit, index) => `
                    <div class="bg-white p-6 rounded-xl shadow-sm">
                        <div class="flex items-center mb-4">
                            <div class="w-10 h-10 bg-${['teal', 'orange', 'green'][index % 3]}-100 rounded-lg flex items-center justify-center mr-3">
                                <svg class="w-5 h-5 text-${['teal', 'orange', 'green'][index % 3]}-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <h4 class="font-semibold text-gray-800">${benefit.split(':')[0]}</h4>
                        </div>
                        <p class="text-gray-600">${benefit.split(':')[1] || benefit}</p>
                    </div>
                `).join('')}
                <div class="bg-gradient-to-r from-teal-600 to-blue-600 text-white p-6 rounded-xl">
                    <div class="text-center">
                        <div class="text-4xl font-bold mb-2">${data.roi}</div>
                        <div class="text-lg">Expected Annual ROI</div>
                    </div>
                </div>
            `;
            
            // Animate content update
            anime({
                targets: [businessContent, solutionContent],
                opacity: [0, 1],
                translateY: [20, 0],
                duration: 500,
                easing: 'easeOutQuart'
            });
        });
    });

    // Auto-select first business type
    if (businessTypes.length > 0) {
        businessTypes[0].click();
    }
}

// Animate number values
function animateValue(elementId, targetValue, suffix = '', prefix = '') {
    const element = document.getElementById(elementId);
    if (!element) return;

    anime({
        targets: { value: 0 },
        value: targetValue,
        duration: 1500,
        easing: 'easeOutQuart',
        update: function(anim) {
            element.textContent = prefix + Math.round(anim.animatables[0].target.value) + suffix;
        }
    });
}

// Feature cards interaction
function initializeFeatureCards() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        const learnMoreBtn = card.querySelector('button');
        const details = card.querySelector('.feature-details');
        
        learnMoreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Toggle details visibility
            if (details.classList.contains('hidden')) {
                details.classList.remove('hidden');
                learnMoreBtn.textContent = 'Show Less ←';
                
                // Animate details appearance
                anime({
                    targets: details,
                    opacity: [0, 1],
                    translateY: [-20, 0],
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            } else {
                details.classList.add('hidden');
                learnMoreBtn.textContent = 'Learn More →';
            }
        });
    });
}

// Demo POS Simulator
function initializeDemoSimulator() {
    const productsGrid = document.getElementById('products-grid');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const clearCartBtn = document.getElementById('clear-cart');
    
    let cart = [];
    let total = 0;

    // Add product to cart
    productsGrid.addEventListener('click', (e) => {
        const productCard = e.target.closest('.demo-item');
        if (!productCard) return;
        
        const productName = productCard.dataset.product;
        const productPrice = parseFloat(productCard.dataset.price);
        
        // Add to cart array
        const existingItem = cart.find(item => item.name === productName);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name: productName, price: productPrice, quantity: 1 });
        }
        
        updateCartDisplay();
        
        // Visual feedback
        anime({
            targets: productCard,
            scale: [1, 1.1, 1],
            duration: 200,
            easing: 'easeOutQuart'
        });
    });

    // Update cart display
    function updateCartDisplay() {
        total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-gray-400 text-center py-8">Click products to add them</p>';
            checkoutBtn.disabled = true;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item flex justify-between items-center text-white">
                    <div>
                        <span class="font-medium">${item.name}</span>
                        <span class="text-gray-400 text-sm ml-2">x${item.quantity}</span>
                    </div>
                    <span class="font-semibold">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('');
            checkoutBtn.disabled = false;
        }
        
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }

    // Checkout functionality
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50';
        successMessage.innerHTML = `
            <div class="flex items-center">
                <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Sale completed successfully! $${total.toFixed(2)}
            </div>
        `;
        document.body.appendChild(successMessage);
        
        // Animate success message
        anime({
            targets: successMessage,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
        
        // Remove message after 3 seconds
        setTimeout(() => {
            anime({
                targets: successMessage,
                translateX: 300,
                opacity: 0,
                duration: 300,
                easing: 'easeInQuart',
                complete: () => successMessage.remove()
            });
        }, 3000);
        
        // Clear cart
        cart = [];
        updateCartDisplay();
    });

    // Clear cart
    clearCartBtn.addEventListener('click', () => {
        cart = [];
        updateCartDisplay();
    });
}

// Testimonial carousel
function initializeTestimonialCarousel() {
    const carousel = document.getElementById('testimonial-carousel');
    if (!carousel) return;

    new Splide(carousel, {
        type: 'loop',
        autoplay: true,
        interval: 5000,
        pauseOnHover: true,
        arrows: false,
        pagination: true,
        gap: '2rem',
        breakpoints: {
            768: {
                gap: '1rem'
            }
        }
    }).mount();
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Animate feature cards
                if (element.classList.contains('feature-card')) {
                    anime({
                        targets: element,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 600,
                        easing: 'easeOutQuart',
                        delay: anime.stagger(100)
                    });
                }
                
                // Animate other elements
                if (element.classList.contains('animate-on-scroll')) {
                    anime({
                        targets: element,
                        opacity: [0, 1],
                        translateY: [20, 0],
                        duration: 800,
                        easing: 'easeOutQuart'
                    });
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });

    // Observe other elements
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add click handlers for buttons that don't have specific functionality
document.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    
    const buttonText = button.textContent.trim();
    
    // Handle generic buttons that need placeholder functionality
    if (['Get Started', 'Watch Video', 'Start Free Trial', 'Schedule Demo'].includes(buttonText)) {
        e.preventDefault();
        
        // Show coming soon message
        const message = document.createElement('div');
        message.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-4 rounded-lg shadow-lg z-50';
        message.innerHTML = `
            <div class="flex items-center">
                <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Coming soon! This feature is being developed.
            </div>
        `;
        document.body.appendChild(message);
        
        // Animate and remove
        anime({
            targets: message,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
        
        setTimeout(() => {
            anime({
                targets: message,
                translateX: 300,
                opacity: 0,
                duration: 300,
                easing: 'easeInQuart',
                complete: () => message.remove()
            });
        }, 3000);
    }
});

// Add hover effects for interactive elements
document.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains('feature-card')) {
        anime({
            targets: e.target,
            scale: 1.02,
            duration: 200,
            easing: 'easeOutQuart'
        });
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.classList.contains('feature-card')) {
        anime({
            targets: e.target,
            scale: 1,
            duration: 200,
            easing: 'easeOutQuart'
        });
    }
});

// Performance optimization
window.addEventListener('resize', debounce(() => {
    // Handle resize events
    if (window.innerWidth < 768) {
        // Mobile-specific adjustments
        document.body.classList.add('mobile');
    } else {
        document.body.classList.remove('mobile');
    }
}, 250));

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// Load completion tracking
window.addEventListener('load', () => {
    // Track page load completion
    console.log('QuantumFlow AI landing page loaded successfully');
});