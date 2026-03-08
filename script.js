// Product data - Épices et aromates
const products = [
    {
        id: 1,
        name: 'Curcuma Bio',
        category: 'epices-moulues',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
        description: 'Curcuma moulu biologique de première qualité'
    },
    {
        id: 2,
        name: 'Paprika Fumé',
        category: 'epices-moulues',
        price: 7.49,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Paprika fumé espagnol authentique'
    },
    {
        id: 3,
        name: 'Cumin en Poudre',
        category: 'epices-moulues',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Cumin moulu aromatique'
    },
    {
        id: 4,
        name: 'Gingembre Moulu',
        category: 'epices-moulues',
        price: 9.49,
        image: 'https://images.unsplash.com/photo-1615485925763-867862f80a4a?w=400&h=300&fit=crop',
        description: 'Gingembre bio en poudre'
    },
    {
        id: 5,
        name: 'Bâtons de Cannelle',
        category: 'epices-entieres',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Cannelle de Ceylan en bâtons'
    },
    {
        id: 6,
        name: 'Clous de Girofle',
        category: 'epices-entieres',
        price: 11.49,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Clous de girofle entiers Madagascar'
    },
    {
        id: 7,
        name: 'Graines de Cardamome',
        category: 'epices-entieres',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Cardamome verte premium'
    },
    {
        id: 8,
        name: 'Poivre Noir en Grains',
        category: 'epices-entieres',
        price: 8.49,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Poivre noir de Tellicherry'
    },
    {
        id: 9,
        name: 'Mélange Curry Madras',
        category: 'melanges',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Mélange d\'épices curry traditionnel'
    },
    {
        id: 10,
        name: 'Ras el Hanout',
        category: 'melanges',
        price: 12.49,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Mélange marocain aux 27 épices'
    },
    {
        id: 11,
        name: 'Herbes de Provence',
        category: 'melanges',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Mélange d\'herbes aromatiques du sud'
    },
    {
        id: 12,
        name: 'Quatre Épices',
        category: 'melanges',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Mélange français traditionnel'
    },
    {
        id: 13,
        name: 'Safran Pur',
        category: 'epices-prestige',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Safran rouge en pistils - 1g'
    },
    {
        id: 14,
        name: 'Vanille de Madagascar',
        category: 'epices-prestige',
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Gousses de vanille noire - 3 gousses'
    },
    {
        id: 15,
        name: 'Sumac',
        category: 'epices-moulues',
        price: 9.49,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Sumac moulu acidulé'
    },
    {
        id: 16,
        name: 'Fenugrec',
        category: 'epices-entieres',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        description: 'Graines de fenugrec biologiques'
    }
];

// Cart state
let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartIcon = document.querySelector('.cart-icon');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
});

// Render products
function renderProducts(productsToRender) {
    productGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${product.price.toFixed(2)} €</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Ajouter au panier
                </button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Get category name in French
function getCategoryName(category) {
    const categories = {
        'epices-moulues': 'Épices Moulues',
        'epices-entieres': 'Épices Entières',
        'melanges': 'Mélanges d\'Épices',
        'epices-prestige': 'Épices de Prestige'
    };
    return categories[category] || category;
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Animate button
    const btn = event.target.closest('.add-to-cart-btn');
    btn.classList.add('adding');
    setTimeout(() => {
        btn.classList.remove('adding');
    }, 500);
    
    updateCart();
    showToast(`${product.name} ajouté au panier!`);
}

// Update cart display
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 40px 0;">Votre panier est vide</p>';
    } else {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toFixed(2)} €</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `${total.toFixed(2)} €`;
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2000);
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            if (filter === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === filter);
                renderProducts(filtered);
            }
        });
    });
    
    // Open cart
    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
    });
    
    // Close cart
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
    });
    
    // Close cart with overlay click
    overlay.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
    });
    
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Category cards click
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const filter = card.dataset.category;
            
            // Update filter buttons
            filterBtns.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.filter === filter) {
                    btn.classList.add('active');
                }
            });
            
            // Filter products
            const filtered = products.filter(p => p.category === filter);
            renderProducts(filtered);
            
            // Scroll to products section
            document.getElementById('produits').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// Checkout button
document.querySelector('.btn-checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Votre panier est vide!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Merci pour votre commande!\nTotal: ${total.toFixed(2)} €\n\nCeci est une démo.`);
    
    // Clear cart
    cart = [];
    updateCart();
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});
