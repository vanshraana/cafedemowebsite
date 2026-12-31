// Preloader Logic
const hidePreloader = () => {
    const preloader = document.getElementById('preloader');
    if (preloader && !preloader.classList.contains('fade-out')) {
        preloader.classList.add('fade-out');
        document.body.classList.remove('loading');
    }
};

window.addEventListener('load', () => {
    setTimeout(hidePreloader, 1200); // Wait 1.2s to show animation
});

// Failsafe: if an image or asset is broken and load event hangs, force hide after 2.5s
setTimeout(hidePreloader, 2500);

document.addEventListener('DOMContentLoaded', () => {
    // Scroll Header
    const header = document.querySelector('.header');
    
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide on scroll down, show on scroll up
        if (currentScroll > lastScroll && currentScroll > 150) {
            header.classList.add('header-hidden');
        } else {
            header.classList.remove('header-hidden');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Scroll Animations (Simple Intersection Observer)
    const fadeElements = document.querySelectorAll('.feature-card, .product-card, .zigzag-image, .zigzag-content, .location-item, .section-header');
    
    // Add base styles for animations
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Floating Donut Parallax
    const donut = document.querySelector('.floating-donut');
    if (donut) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            // Negative translateY creates an accelerated upwards scroll effect
            const translateY = -scrollY * 0.85;
            const rotate = scrollY * 0.2;
            donut.style.transform = `translateY(${translateY}px) rotate(${rotate}deg)`;
        });
    }

    // Shop Category Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (filterBtns.length > 0 && productCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                productCards.forEach(card => {
                    // Make visible for animation calculation
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        setTimeout(() => { 
                            card.style.opacity = '1'; 
                            card.style.transform = 'translateY(0)'; 
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => { 
                            card.style.display = 'none'; 
                        }, 300); // Matches transition duration
                    }
                });
            });
        });
    }

    // Cart Functionality
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    
    // Find shopping bag icon in header
    const headerCartIcon = document.querySelector('.header-icons button i.fa-shopping-bag')?.parentElement;
    
    let cartCountEl = null;
    if (headerCartIcon) {
        cartCountEl = document.createElement('span');
        cartCountEl.classList.add('cart-count');
        cartCountEl.textContent = '0';
        cartCountEl.style.display = 'none'; // hide until item added
        headerCartIcon.appendChild(cartCountEl);
    }
    
    // Toast Container
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);

    let currentCartCount = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            currentCartCount++;
            
            if (cartCountEl) {
                cartCountEl.style.display = 'flex';
                cartCountEl.textContent = currentCartCount;
                cartCountEl.classList.add('bump');
                setTimeout(() => cartCountEl.classList.remove('bump'), 300);
            }

            // Create toast
            const toast = document.createElement('div');
            toast.className = 'toast';
            
            const card = btn.closest('.product-card');
            let productName = "Item";
            if (card) {
                const titleEl = card.querySelector('.product-title');
                if (titleEl) productName = titleEl.textContent;
            }
            
            toast.innerHTML = `
                <i class="fas fa-check-circle" style="color: var(--primary); font-size: 1.2rem;"></i> 
                <span style="flex: 1; margin-right: 15px;">${productName} added!</span>
                <a href="cart.html" style="color: var(--primary-dark); background: var(--primary-light); font-weight: 600; font-size: 0.85rem; text-decoration: none; padding: 6px 12px; border-radius: 50px; white-space: nowrap; transition: all 0.3s ease;">Go to Cart</a>
            `;
            toastContainer.appendChild(toast);
            
            // Show toast
            setTimeout(() => toast.classList.add('show'), 10);
            
            // Remove toast
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 5000);
        });
    });
});
