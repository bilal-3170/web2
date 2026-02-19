// Extended product list for products page
const allProducts = [
    {
        id: 1,
        name: "English Willow Pro",
        price: 299.99,
        category: "professional",
        image: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&h=500&fit=crop",
        description: "Premium Grade 1 English Willow with perfect balance. Handcrafted with precision for professional players.",
        rating: 4.5,
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Kashmir Willow Premium",
        price: 149.99,
        category: "amateur",
        image: "https://images.unsplash.com/photo-1531415074968-7966b3a3eda4?w=500&h=500&fit=crop",
        description: "High-quality Kashmir Willow for exceptional power. Perfect for club and amateur level cricket.",
        rating: 4.0,
        badge: "new"
    },
    {
        id: 3,
        name: "Professional Edition",
        price: 399.99,
        category: "professional",
        image: "https://images.unsplash.com/photo-1593766787879-e8c78e09cec1?w=500&h=500&fit=crop",
        description: "Tournament-grade bat with superior sweet spot. Designed for international level performance.",
        rating: 5.0
    },
    {
        id: 4,
        name: "Junior Cricket Bat",
        price: 89.99,
        category: "junior",
        image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500&h=500&fit=crop",
        description: "Perfect size and weight for young cricketers. Lightweight design with excellent grip.",
        rating: 4.6
    },
    {
        id: 5,
        name: "Training Bat",
        price: 99.99,
        category: "training",
        image: "https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?w=500&h=500&fit=crop",
        description: "Durable practice bat for intensive training sessions. Built to withstand heavy use.",
        rating: 4.2,
        badge: "sale"
    },
    {
        id: 6,
        name: "Limited Edition",
        price: 499.99,
        category: "professional",
        image: "https://images.unsplash.com/photo-1531415074968-7966b3a3eda4?w=500&h=500&fit=crop",
        description: "Exclusive design with custom engraving options. Collector's item with exceptional quality.",
        rating: 5.0
    },
    {
        id: 7,
        name: "Power Hitter Special",
        price: 279.99,
        category: "professional",
        image: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&h=500&fit=crop",
        description: "Designed for aggressive batting. Large sweet spot and powerful hitting capability.",
        rating: 4.7
    },
    {
        id: 8,
        name: "All-Rounder Bat",
        price: 189.99,
        category: "amateur",
        image: "https://images.unsplash.com/photo-1593766787879-e8c78e09cec1?w=500&h=500&fit=crop",
        description: "Versatile bat suitable for all playing styles. Great balance between power and control.",
        rating: 4.3
    },
    {
        id: 9,
        name: "Beginner's Choice",
        price: 79.99,
        category: "training",
        image: "https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?w=500&h=500&fit=crop",
        description: "Perfect for newcomers to cricket. Affordable and reliable for learning the basics.",
        rating: 4.0
    },
    {
        id: 10,
        name: "Youth Player Bat",
        price: 119.99,
        category: "junior",
        image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500&h=500&fit=crop",
        description: "Designed for teenage cricketers. Optimal size for growing players.",
        rating: 4.4
    },
    {
        id: 11,
        name: "Match Winner",
        price: 349.99,
        category: "professional",
        image: "https://images.unsplash.com/photo-1531415074968-7966b3a3eda4?w=500&h=500&fit=crop",
         description: "Elite performance bat used by professional players. Superior craftsmanship and balance.",
        rating: 4.9
    },
    {
        id: 12,
        name: "Practice Net Special",
        price: 69.99,
        category: "training",
        image: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&h=500&fit=crop",
        description: "Heavy-duty bat for net practice. Extremely durable and long-lasting.",
        rating: 3.8,
        badge: "sale"
    }
];

let filteredProducts = [...allProducts];

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(allProducts);
});

// Display products
function displayProducts(products) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    if (products.length === 0) {
        productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #666;">No products found matching your criteria.</p>';
        return;
    }

    products.forEach(product => {
        const badgeHTML = product.badge 
            ? `<div class="product-badge ${product.badge === 'sale' ? 'sale' : product.badge === 'new' ? 'new' : ''}">${product.badge}</div>` 
            : '';

        const productCard = `
            <div class="product-card">
                ${badgeHTML}
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-overlay">
                        <button class="btn-quick-view" onclick="viewProduct(${product.id})">Quick View</button>
                    </div>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-rating">
                        ${generateStars(product.rating)}
                        <span>(${product.rating})</span>
                    </div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="price">$${product.price.toFixed(2)}</span>
                        <button class="btn-add-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        productGrid.innerHTML += productCard;
    });
}

// Generate star rating HTML
function generateStars(rating) {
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
    
    return stars;
}

// Filter products
function filterProducts() {
    const category = document.getElementById('categoryFilter').value;
    const priceRange = document.getElementById('priceFilter').value;
    const sortBy = document.getElementById('sortFilter').value;

    // Filter by category
    let filtered = [...allProducts];
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }

    // Filter by price
    if (priceRange !== 'all') {
        if (priceRange === '0-100') {
            filtered = filtered.filter(p => p.price < 100);
        } else if (priceRange === '100-200') {
            filtered = filtered.filter(p => p.price >= 100 && p.price < 200);
        } else if (priceRange === '200-400') {
            filtered = filtered.filter(p => p.price >= 200 && p.price < 400);
        } else if (priceRange === '400+') {
            filtered = filtered.filter(p => p.price >= 400);
        }
    }

    // Sort products
    if (sortBy === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    filteredProducts = filtered;
    displayProducts(filtered);
}

// Override viewProduct to work with extended product list
function viewProduct(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalRating').innerHTML = generateStars(product.rating) + `<span>(${product.rating})</span>`;
    
    modal.dataset.productId = productId;
    modal.classList.add('active');
}

// Override addToCart to work with extended product list
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('cricketBatCart') || '[]');
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cricketBatCart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cricketBatCart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}
