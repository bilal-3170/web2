// Cart functionality
let cart = [];
let cartCount = 0;

// Product data
const products = [
    {
        id: 1,
        name: "English Willow Pro",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&h=500&fit=crop",
        description: "Premium Grade 1 English Willow with perfect balance. Handcrafted with precision for professional players.",
        rating: 4.5
    },
    {
        id: 2,
        name: "Kashmir Willow Premium",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1531415074968-7966b3a3eda4?w=500&h=500&fit=crop",
        description: "High-quality Kashmir Willow for exceptional power. Perfect for club and amateur level cricket.",
        rating: 4.0
    },
    {
        id: 3,
        name: "Professional Edition",
        price: 399.99,
        image: "https://images.unsplash.com/photo-1593766787879-e8c78e09cec1?w=500&h=500&fit=crop",
        description: "Tournament-grade bat with superior sweet spot. Designed for international level performance.",
        rating: 5.0
    },
    {
        id: 4,
        name: "Junior Cricket Bat",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500&h=500&fit=crop",
        description: "Perfect size and weight for young cricketers. Lightweight design with excellent grip.",
        rating: 4.6
    },
    {
        id: 5,
        name: "Training Bat",
        price: 99.99,
        image: "https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?w=500&h=500&fit=crop",
        description: "Durable practice bat for intensive training sessions. Built to withstand heavy use.",
        rating: 4.2
    },
    {
        id: 6,
        name: "Limited Edition",
        price: 499.99,
        image: "https://images.unsplash.com/photo-1531415074968-7966b3a3eda4?w=500&h=500&fit=crop",
        description: "Exclusive design with custom engraving options. Collector's item with exceptional quality.",
        rating: 5.0
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    updateCartCount();
    initializeHamburgerMenu();
});

// Hamburger menu
function initializeHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
            }
        });
    }
}

// View product in modal
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    
    // Set rating
    const modalRating = document.getElementById('modalRating');
    modalRating.innerHTML = generateRatingStars(product.rating);
    
    // Store current product ID
    modal.dataset.productId = productId;
    
    modal.classList.add('active');
}

// Generate rating stars
function generateRatingStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    stars += `<span>(${rating})</span>`;
    return stars;
}

// Close modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

// Add to cart from modal
function addToCartFromModal() {
    const modal = document.getElementById('productModal');
    const productId = parseInt(modal.dataset.productId);
    addToCart(productId);
    closeModal();
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount = totalItems;
    
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cricketBatCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cricketBatCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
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

// Newsletter subscription
function subscribeNewsletter(event) {
    event.preventDefault();
    
    const form = event.target;
    const email = form.querySelector('input[type="email"]').value;
    
    // Simulate subscription
    showNotification(`Successfully subscribed with ${email}!`);
    form.reset();
}

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .product-card, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                entry.target.style.transition = 'all 0.6s ease';
                ple
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize animations
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateOnScroll);
} else {
    animateOnScroll();
}

// Handle window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            document.getElementById('navMenu').classList.remove('active');
        }
    }, 250);
});

// Prevent context menu on product images (optional)
document.querySelectorAll('.product-image img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        // e.preventDefault(); // Uncomment to disable right-click on images
    });
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
});

// Console welcome message
console.log('%cWelcome to CricketBat Pro! 🏏', 'color: #2d7a4e; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with ❤️ for cricket enthusiasts', 'color: #666; font-size: 14px;');
