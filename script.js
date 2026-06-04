// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const navHeight = document.querySelector('nav').offsetHeight;
            const targetPosition = target.offsetTop - navHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            document.querySelectorAll('.nav-link-dreamy').forEach(link => {
                link.classList.remove('active-link');
            });
            if (this.classList.contains('nav-link-dreamy')) {
                this.classList.add('active-link');
            }
        }
    });
});

// Cart Storage
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

// Add to cart animation
function addToCart(productData) {
    // Add to cart array
    const existingItem = cartItems.find(item => item.name === productData.name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            ...productData,
            quantity: 1,
            id: Date.now()
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    // Update cart badge
    updateCartBadge();
    
    // Show notification
    showNotification(`${productData.name} ditambahkan ke keranjang!`);
    
    // Animate cart icon
    const cartBtn = document.querySelector('.fa-shopping-cart').parentElement;
    cartBtn.style.animation = 'none';
    setTimeout(() => {
        cartBtn.style.animation = 'pulse 0.5s ease-in-out';
    }, 10);
}

function updateCartBadge() {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.icon-badge').forEach(badge => {
        if (badge.parentElement.querySelector('.fa-shopping-cart')) {
            badge.textContent = totalItems;
        }
    });
}

// Initialize cart badge on load
updateCartBadge();

// Add event listeners to all add-to-cart buttons
document.addEventListener('click', function(e) {
    if (e.target.closest('.add-to-cart-btn, .add-to-cart-btn-enhanced')) {
        e.preventDefault();
        e.stopPropagation();
        
        const button = e.target.closest('.add-to-cart-btn, .add-to-cart-btn-enhanced');
        const productCard = button.closest('.product-card, .product-card-enhanced, .wishlist-card');
        
        if (productCard) {
            const productName = productCard.querySelector('h3, .product-title-enhanced').textContent;
            const priceText = productCard.querySelector('.text-purple-400, .text-pink-400, .text-blue-400, .product-price').textContent;
            const price = parseInt(priceText.replace(/\D/g, ''));
            const image = productCard.querySelector('img').src;
            
            addToCart({
                name: productName,
                price: price,
                image: image
            });
            
            // Button animation
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check mr-2"></i>Ditambahkan!';
            button.style.background = 'linear-gradient(to right, #10b981, #059669)';
            
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.background = '';
            }, 2000);
        }
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards and category cards
document.querySelectorAll('.product-card, .category-card, .feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Newsletter form submission - handled later with enhanced version

// Search functionality (old - not used)
const searchInputOld = document.querySelector('.search-input');
searchInputOld?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    console.log('Searching for:', searchTerm);
    // Add your search logic here
});

// Mobile menu toggle (if needed)
const createMobileMenu = () => {
    const nav = document.querySelector('nav .container');
    const menuBtn = document.createElement('button');
    menuBtn.className = 'md:hidden text-2xl text-purple-400';
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    menuBtn.addEventListener('click', () => {
        const navLinks = document.querySelector('nav .md\\:flex');
        navLinks.classList.toggle('hidden');
        navLinks.classList.toggle('flex');
        navLinks.classList.toggle('flex-col');
        navLinks.classList.toggle('absolute');
        navLinks.classList.toggle('top-full');
        navLinks.classList.toggle('left-0');
        navLinks.classList.toggle('w-full');
        navLinks.classList.toggle('bg-white');
        navLinks.classList.toggle('p-4');
        navLinks.classList.toggle('shadow-lg');
    });
};

// Add parallax effect to hero image
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image-container');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Product hover effect
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 25px 50px -12px rgba(205, 180, 219, 0.5)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

// This is now handled by the category-clickable functionality below

// Product card click - show detail (UNIFIED EVENT LISTENER)
document.addEventListener('click', function(e) {
    const productCard = e.target.closest('.product-card, .product-card-enhanced, .category-product-card');
    
    if (productCard && !e.target.closest('.add-to-cart-btn, .add-to-cart-btn-enhanced')) {
        e.preventDefault();
        
        // Get product data from attributes or DOM
        const productName = productCard.getAttribute('data-product-name') || productCard.querySelector('h3, .product-title-enhanced').textContent;
        const productPrice = productCard.getAttribute('data-product-price') || productCard.querySelector('.text-purple-400, .text-pink-400, .text-blue-400, .font-bold, .product-price').textContent.replace(/\D/g, '');
        const productImage = productCard.getAttribute('data-product-image') || productCard.querySelector('img').src;
        const productDescription = productCard.getAttribute('data-product-description') || productCard.querySelector('.product-desc')?.textContent || 'Produk berkualitas tinggi';
        const productRating = parseInt(productCard.getAttribute('data-product-rating')) || 5;
        
        // Show enhanced product detail modal
        showEnhancedProductDetail({
            name: productName,
            price: parseInt(productPrice),
            image: productImage,
            description: productDescription,
            rating: productRating
        });
        
        // Add visual feedback
        productCard.style.transform = 'scale(0.98)';
        setTimeout(() => {
            productCard.style.transform = '';
        }, 150);
    }
});

function showProductDetail(product) {
    // Create modal
    const modal = document.createElement('div');
    modal.id = 'product-detail-modal';
    modal.className = 'product-detail-modal';
    modal.innerHTML = `
        <div class="product-detail-overlay" onclick="closeProductDetail()"></div>
        <div class="product-detail-content">
            <button class="product-detail-close" onclick="closeProductDetail()">
                <i class="fas fa-times"></i>
            </button>
            <div class="grid md:grid-cols-2 gap-8">
                <div>
                    <img src="${product.image}" alt="${product.name}" class="rounded-2xl w-full">
                </div>
                <div>
                    <h2 class="text-3xl font-bold mb-4">${product.name}</h2>
                    <div class="flex items-center mb-4">
                        <span class="text-yellow-400 text-xl">${'★'.repeat(product.rating)}${'☆'.repeat(5-product.rating)}</span>
                        <span class="text-gray-500 ml-2">(${Math.floor(Math.random() * 200) + 50} ulasan)</span>
                    </div>
                    <div class="mb-6">
                        <span class="text-4xl font-bold text-purple-400">Rp ${parseInt(product.price).toLocaleString()}</span>
                    </div>
                    <p class="text-gray-600 mb-6">Produk segar berkualitas tinggi yang dipilih khusus untuk Anda. Dijamin kesegaran dan kualitasnya!</p>
                    <div class="mb-6">
                        <h4 class="font-semibold mb-2">Keunggulan:</h4>
                        <ul class="list-disc list-inside text-gray-600 space-y-1">
                            <li>100% Segar dan Berkualitas</li>
                            <li>Langsung dari Petani Lokal</li>
                            <li>Tanpa Pengawet</li>
                            <li>Harga Terjangkau</li>
                        </ul>
                    </div>
                    <button class="add-to-cart-btn text-lg py-4" onclick="addToCartFromModal('${product.name}', ${product.price}, '${product.image}')">
                        <i class="fas fa-cart-plus mr-2"></i>Tambahkan ke Keranjang
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);
}

function closeProductDetail() {
    const modal = document.getElementById('product-detail-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

function addToCartFromModal(name, price, image) {
    addToCart({ name, price, image });
    closeProductDetail();
}

window.closeProductDetail = closeProductDetail;
window.addToCartFromModal = addToCartFromModal;

// Login form submission
const loginForm = document.querySelector('#login form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        if (email && password) {
            const submitBtn = this.querySelector('.login-btn');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Memproses...';
            
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i>Berhasil!';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                
                setTimeout(() => {
                    alert('Login berhasil! Selamat berbelanja 🛒');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 1000);
            }, 1500);
        }
    });
}

// Reset category filter
const resetFilter = () => {
    document.querySelectorAll('.product-card').forEach(product => {
        product.style.display = 'block';
    });
    document.querySelectorAll('.category-card').forEach(c => {
        c.style.background = '';
        c.querySelector('h3').style.color = '';
        c.querySelector('p').style.color = '';
    });
};

// Add reset button functionality (if you want to add one)
window.resetCategoryFilter = resetFilter;

console.log('PanganKu website loaded successfully! 🛒');


// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        const icon = this.querySelector('i');
        
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.mobile-menu-item').forEach(item => {
        item.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scroll-top-btn');

if (scrollTopBtn) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top when clicked
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hide initially
    scrollTopBtn.style.display = 'none';
}

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link-dreamy');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active-link');
        }
    });
});

// Dropdown Menu - Keep open on hover
document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
    let timeout;
    
    dropdown.addEventListener('mouseenter', () => {
        clearTimeout(timeout);
    });
    
    dropdown.addEventListener('mouseleave', () => {
        timeout = setTimeout(() => {
            // Dropdown will close automatically via CSS
        }, 200);
    });
});

// Contact Form Submission - handled later in the file

// Promo Timer Countdown (Example)
function startCountdown() {
    const countdownElements = document.querySelectorAll('.promo-card .text-red-500');
    
    countdownElements.forEach(element => {
        let hours = 2;
        let minutes = 45;
        let seconds = 30;
        
        setInterval(() => {
            seconds--;
            
            if (seconds < 0) {
                seconds = 59;
                minutes--;
            }
            
            if (minutes < 0) {
                minutes = 59;
                hours--;
            }
            
            if (hours < 0) {
                hours = 0;
                minutes = 0;
                seconds = 0;
            }
            
            element.textContent = `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    });
}

startCountdown();

// Wishlist Button Functionality
document.querySelectorAll('.icon-btn-dreamy .fa-heart').forEach(btn => {
    btn.parentElement.addEventListener('click', function(e) {
        e.preventDefault();
        
        const badge = this.querySelector('.icon-badge');
        const currentCount = parseInt(badge.textContent);
        
        // Toggle animation
        this.style.transform = 'scale(1.2)';
        btn.style.color = '#FF6B9D';
        
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
        
        // Update count (example)
        badge.textContent = currentCount + 1;
    });
});

// Enhanced Search Functionality
const searchInputDreamy = document.querySelector('.search-input-dreamy');
if (searchInputDreamy) {
    searchInputDreamy.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    searchInputDreamy.addEventListener('blur', function() {
        this.parentElement.style.transform = '';
    });
    
    searchInputDreamy.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length > 2) {
            console.log('Searching for:', searchTerm);
            // Add your search logic here
        }
    });
}

// Smooth reveal animations for elements
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.promo-card, .contact-info-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
};

observeElements();

console.log('PanganKu - Dreamy Navigation Loaded! ✨');


// ===== TRACKING FUNCTIONALITY ===== (Enhanced version below)

// ===== EXPEDITION SELECTION =====
document.querySelectorAll('.expedition-card').forEach(card => {
    card.addEventListener('click', function() {
        // Remove selected from all cards
        document.querySelectorAll('.expedition-card').forEach(c => {
            c.classList.remove('selected');
            const btn = c.querySelector('.expedition-select-btn');
            btn.textContent = 'Pilih';
        });
        
        // Add selected to clicked card
        this.classList.add('selected');
        const btn = this.querySelector('.expedition-select-btn');
        btn.textContent = 'Terpilih';
        
        // Show notification
        const expeditionName = this.querySelector('h4').textContent;
        showNotification(`Ekspedisi ${expeditionName} berhasil dipilih!`);
    });
});

// ===== CATEGORY PRODUCTS =====
const categoryProducts = {
    sayuran: [
        { name: 'Bayam Segar', price: 15000, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300', rating: 5 },
        { name: 'Kangkung Organik', price: 12000, image: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=300', rating: 5 },
        { name: 'Brokoli Premium', price: 25000, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300', rating: 4 },
        { name: 'Wortel Manis', price: 18000, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300', rating: 5 },
    ],
    buah: [
        { name: 'Apel Fuji', price: 35000, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300', rating: 5 },
        { name: 'Jeruk Mandarin', price: 28000, image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=300', rating: 5 },
        { name: 'Pisang Cavendish', price: 20000, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=300', rating: 4 },
        { name: 'Mangga Harum Manis', price: 32000, image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300', rating: 5 },
    ],
    protein: [
        { name: 'Daging Ayam Fillet', price: 45000, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300', rating: 5 },
        { name: 'Ikan Salmon Segar', price: 85000, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300', rating: 5 },
        { name: 'Udang Jumbo', price: 95000, image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300', rating: 4 },
        { name: 'Daging Sapi Wagyu', price: 150000, image: 'https://images.unsplash.com/photo-1588347818036-8fc5e6b0733c?w=300', rating: 5 },
    ],
    roti: [
        { name: 'Roti Tawar Gandum', price: 18000, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300', rating: 4 },
        { name: 'Croissant Butter', price: 25000, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300', rating: 5 },
        { name: 'Donat Coklat', price: 15000, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300', rating: 5 },
        { name: 'Kue Brownies', price: 35000, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300', rating: 4 },
    ]
};

// Helper function for category emoji
function getCategoryEmoji(category) {
    const emojis = {
        'sayuran': '🥬',
        'buah': '🍎',
        'protein': '🥩',
        'roti': '🍞',
        'telur': '🥚',
        'dairy': '🧀'
    };
    return emojis[category] || '🛒';
}

document.querySelectorAll('.category-clickable').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        const categoryName = this.querySelector('h3, .category-title-enhanced').textContent;
        
        showCategoryProducts(category, categoryName);
    });
});

function showCategoryProducts(category, categoryName) {
    const categoriesSection = document.getElementById('categories');
    const categoryProductsSection = document.getElementById('category-products');
    const categoryTitle = document.getElementById('category-title');
    const productsGrid = document.getElementById('category-products-grid');
    
    // Hide categories, show products
    categoriesSection.classList.add('hidden');
    categoryProductsSection.classList.remove('hidden');
    
    // Update title
    categoryTitle.textContent = `Produk ${categoryName}`;
    
    // Load products
    const products = categoryProducts[category] || [];
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card-enhanced" data-product-name="${product.name}" data-product-price="${product.price}" data-product-image="${product.image}">
            <div class="product-image-wrapper">
                <div class="product-badge-enhanced fresh">
                    <i class="fas fa-star mr-1"></i>POPULER
                </div>
                <img src="${product.image}" alt="${product.name}" class="product-image-enhanced">
                <div class="product-overlay">
                    <i class="fas fa-eye text-3xl"></i>
                    <p class="mt-2">Lihat Detail</p>
                </div>
            </div>
            <div class="product-content-enhanced">
                <div class="product-category">${getCategoryEmoji(category)} ${categoryName}</div>
                <h3 class="product-title-enhanced">${product.name}</h3>
                <p class="product-desc">Produk segar berkualitas tinggi pilihan terbaik</p>
                <div class="flex items-center mb-3">
                    <div class="flex text-yellow-400 text-sm">
                        ${'<i class="fas fa-star"></i>'.repeat(product.rating)}
                        ${'<i class="far fa-star"></i>'.repeat(5-product.rating)}
                    </div>
                    <span class="text-sm text-gray-500 ml-2">(${Math.floor(Math.random() * 100 + 50)} ulasan)</span>
                </div>
                <div class="product-price-section">
                    <div>
                        <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                    </div>
                </div>
                <button class="add-to-cart-btn-enhanced">
                    <i class="fas fa-cart-plus mr-2"></i>
                    <span>Tambah ke Keranjang</span>
                </button>
            </div>
        </div>
    `).join('');
    
    // Scroll to section
    setTimeout(() => {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = categoryProductsSection.offsetTop - navHeight - 20;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }, 100);
}

function resetCategoryView() {
    const categoriesSection = document.getElementById('categories');
    const categoryProductsSection = document.getElementById('category-products');
    
    categoryProductsSection.classList.add('hidden');
    categoriesSection.classList.remove('hidden');
    
    categoriesSection.scrollIntoView({ behavior: 'smooth' });
}

// Make it global
window.resetCategoryView = resetCategoryView;

// ===== CART FUNCTIONALITY =====
function updateQuantity(button, change) {
    const quantityInput = button.parentElement.querySelector('.quantity-input');
    let currentValue = parseInt(quantityInput.value);
    let newValue = currentValue + change;
    
    if (newValue < 1) newValue = 1;
    if (newValue > 99) newValue = 99;
    
    quantityInput.value = newValue;
    
    // Update cart in localStorage
    const cartItem = button.closest('.cart-item');
    const productName = cartItem.querySelector('h3').textContent;
    const item = cartItems.find(i => i.name === productName);
    if (item) {
        item.quantity = newValue;
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        updateCartBadge();
        updateCartDisplay();
    }
    
    showNotification(`Jumlah diperbarui menjadi ${newValue}`);
}

function updateCartDisplay() {
    const cartContainer = document.querySelector('.cart-items-container');
    if (!cartContainer) return;
    
    if (cartItems.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-shopping-cart text-6xl text-gray-300 mb-4"></i>
                <p class="text-xl text-gray-600 mb-4">Keranjang Anda kosong</p>
                <a href="#products" class="btn-primary scroll-link">Mulai Belanja</a>
            </div>
        `;
        return;
    }
    
    cartContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3 class="font-bold text-lg">${item.name}</h3>
                <p class="text-xl font-bold text-purple-400 mt-2">Rp ${item.price.toLocaleString()}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(this, -1)">-</button>
                    <input type="number" value="${item.quantity}" class="quantity-input" readonly>
                    <button class="quantity-btn" onclick="updateQuantity(this, 1)">+</button>
                </div>
                <button class="cart-remove-btn" onclick="removeFromCart('${item.name}')">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </div>
        </div>
    `).join('');
    
    // Update summary
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 20000;
    const discount = 10000;
    const total = subtotal + shipping - discount;
    
    const summaryHTML = `
        <h3 class="text-xl font-bold mb-4">Ringkasan Belanja</h3>
        <div class="space-y-3 mb-4">
            <div class="flex justify-between">
                <span class="text-gray-600">Subtotal (${cartItems.reduce((sum, item) => sum + item.quantity, 0)} item)</span>
                <span class="font-semibold">Rp ${subtotal.toLocaleString()}</span>
            </div>
            <div class="flex justify-between">
                <span class="text-gray-600">Ongkir</span>
                <span class="font-semibold">Rp ${shipping.toLocaleString()}</span>
            </div>
            <div class="flex justify-between text-green-600">
                <span>Diskon</span>
                <span class="font-semibold">- Rp ${discount.toLocaleString()}</span>
            </div>
        </div>
        <div class="border-t pt-4 mb-6">
            <div class="flex justify-between text-lg">
                <span class="font-bold">Total</span>
                <span class="font-bold text-purple-400 text-2xl">Rp ${total.toLocaleString()}</span>
            </div>
        </div>
        <button class="checkout-btn">
            <i class="fas fa-lock mr-2"></i>Checkout Sekarang
        </button>
        <a href="#products" class="continue-shopping-btn scroll-link">
            <i class="fas fa-arrow-left mr-2"></i>Lanjut Belanja
        </a>
    `;
    
    const summaryContainer = document.querySelector('.cart-summary');
    if (summaryContainer) {
        summaryContainer.innerHTML = summaryHTML;
    }
}

function removeFromCart(productName) {
    cartItems = cartItems.filter(item => item.name !== productName);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartBadge();
    updateCartDisplay();
    showNotification(`${productName} dihapus dari keranjang`);
}

// Load cart on page load
window.addEventListener('load', () => {
    updateCartDisplay();
});

// When cart section is viewed, update display
const cartSection = document.getElementById('cart');
if (cartSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateCartDisplay();
            }
        });
    });
    observer.observe(cartSection);
}

window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

// ===== DELLUSEP AI FUNCTIONALITY =====
// Conversation context
let conversationContext = {
    lastTopic: null,
    userName: null,
    preferences: [],
    conversationHistory: []
};

const aiRecipes = {
    // Resep Ayam
    'ayam goreng': {
        title: 'Ayam Goreng Crispy',
        ingredients: ['500g ayam fillet', '2 sdm tepung terigu', '1 sdm tepung maizena', 'Bawang putih 3 siung', 'Garam', 'Merica'],
        steps: ['Marinasi ayam dengan bumbu halus 30 menit', 'Balur dengan campuran tepung', 'Goreng dengan api sedang hingga kecoklatan', 'Tiriskan dan sajikan hangat'],
        time: '45 menit',
        difficulty: 'Mudah'
    },
    'ayam bakar': {
        title: 'Ayam Bakar Madu',
        ingredients: ['500g ayam', '3 sdm madu', '2 sdm kecap manis', 'Bumbu halus', 'Jeruk nipis'],
        steps: ['Lumuri ayam dengan bumbu dan madu', 'Diamkan 1 jam', 'Bakar sambil diolesi sisa bumbu', 'Sajikan dengan sambal'],
        time: '1.5 jam',
        difficulty: 'Sedang'
    },
    
    // Resep Sayuran
    'sayur': {
        title: 'Capcay Sayuran Segar',
        ingredients: ['Brokoli', 'Wortel', 'Kembang kol', 'Buncis', 'Saus tiram', 'Bawang putih'],
        steps: ['Tumis bawang putih', 'Masukkan sayuran keras dulu', 'Tambahkan saus dan air', 'Masak hingga matang sempurna'],
        time: '20 menit',
        difficulty: 'Mudah'
    },
    'tumis kangkung': {
        title: 'Tumis Kangkung Belacan',
        ingredients: ['1 ikat kangkung', 'Belacan', 'Cabai merah', 'Bawang putih', 'Garam'],
        steps: ['Tumis bumbu hingga harum', 'Masukkan kangkung', 'Aduk cepat dengan api besar', 'Angkat segera'],
        time: '10 menit',
        difficulty: 'Mudah'
    },
    
    // Resep Ikan
    'ikan': {
        title: 'Ikan Goreng Sambal Matah',
        ingredients: ['500g ikan', 'Jeruk nipis', 'Garam', 'Bawang merah', 'Cabai rawit', 'Serai'],
        steps: ['Bumbui ikan dengan jeruk nipis dan garam', 'Goreng hingga kering', 'Buat sambal matah', 'Siram di atas ikan'],
        time: '30 menit',
        difficulty: 'Mudah'
    },
    
    // Resep Sehat
    'sehat': {
        title: 'Buddha Bowl Sehat',
        ingredients: ['Quinoa/brown rice', 'Sayuran hijau', 'Protein (ayam/tahu)', 'Alpukat', 'Kacang-kacangan', 'Dressing lemon'],
        steps: ['Masak quinoa', 'Panggang protein', 'Susun semua bahan dalam bowl', 'Siram dengan dressing'],
        time: '30 menit',
        difficulty: 'Mudah'
    },
    'salad': {
        title: 'Greek Salad',
        ingredients: ['Selada', 'Tomat cherry', 'Timun', 'Keju feta', 'Olive', 'Olive oil', 'Lemon'],
        steps: ['Potong semua sayuran', 'Campurkan dalam bowl', 'Tambahkan keju dan olive', 'Beri dressing olive oil dan lemon'],
        time: '15 menit',
        difficulty: 'Sangat Mudah'
    },
    
    // Resep Cepat
    'cepat': {
        title: 'Nasi Goreng Spesial',
        ingredients: ['Nasi putih', 'Telur', 'Sayuran (wortel, kacang polong)', 'Kecap manis', 'Bawang putih', 'Cabai'],
        steps: ['Tumis bumbu hingga harum', 'Masukkan sayuran', 'Tambahkan nasi dan telur', 'Bumbui dengan kecap'],
        time: '20 menit',
        difficulty: 'Mudah'
    },
    'mie goreng': {
        title: 'Mie Goreng Jawa',
        ingredients: ['Mie kuning', 'Sayuran', 'Telur', 'Kecap manis', 'Sawi', 'Cabai'],
        steps: ['Rebus mie', 'Tumis bumbu', 'Masukkan mie dan sayuran', 'Aduk rata dengan kecap'],
        time: '15 menit',
        difficulty: 'Mudah'
    },
    
    // Resep Dessert
    'dessert': {
        title: 'Puding Coklat Lembut',
        ingredients: ['1 bungkus agar-agar coklat', '500ml susu cair', '3 sdm gula', 'Keju parut untuk topping'],
        steps: ['Masak semua bahan hingga mendidih', 'Aduk rata', 'Tuang ke cetakan', 'Dinginkan dalam kulkas'],
        time: '30 menit + dingin',
        difficulty: 'Sangat Mudah'
    },
    'kue': {
        title: 'Brownies Kukus',
        ingredients: ['200g coklat', '100g mentega', '3 butir telur', '150g gula', '100g tepung'],
        steps: ['Lelehkan coklat dan mentega', 'Kocok telur dan gula', 'Campurkan semua bahan', 'Kukus 30 menit'],
        time: '45 menit',
        difficulty: 'Sedang'
    },
    
    // Resep Daging
    'daging': {
        title: 'Beef Teriyaki',
        ingredients: ['300g daging sapi', 'Saus teriyaki', 'Bawang bombay', 'Wijen', 'Minyak wijen'],
        steps: ['Iris tipis daging', 'Marinasi dengan saus teriyaki', 'Tumis dengan bawang bombay', 'Taburi wijen'],
        time: '25 menit',
        difficulty: 'Mudah'
    },
    'rendang': {
        title: 'Rendang Daging',
        ingredients: ['500g daging sapi', 'Santan kental', 'Bumbu rendang', 'Serai', 'Daun jeruk', 'Cabai'],
        steps: ['Tumis bumbu halus', 'Masukkan daging', 'Tuang santan', 'Masak hingga bumbu meresap dan kering'],
        time: '2-3 jam',
        difficulty: 'Sulit'
    }
};

const aiTips = {
    'tips memasak': 'Tips Memasak Profesional:\n\n1. 🔪 Selalu gunakan pisau tajam\n2. 🧂 Cicip makanan saat memasak\n3. 🔥 Panaskan wajan sebelum memasak\n4. 🥘 Jangan terlalu sering mengaduk\n5. ⏰ Gunakan timer untuk hasil konsisten\n6. 🧊 Simpan bumbu di kulkas untuk kesegaran\n7. 📝 Siapkan semua bahan sebelum memasak',
    
    'cara memotong': 'Teknik Memotong yang Benar:\n\n🔪 Sayuran:\n- Potong dengan gerakan maju-mundur\n- Jari tangan kiri melengkung\n- Pisau selalu menempel pada buku jari\n\n🥩 Daging:\n- Potong melawan serat untuk tekstur lembut\n- Gunakan pisau tajam\n- Daging setengah beku lebih mudah dipotong',
    
    'bumbu dasar': 'Bumbu Dasar Masakan Indonesia:\n\n🧄 Bumbu Putih:\n- Bawang putih, merica, ketumbar\n\n🌶️ Bumbu Merah:\n- Bawang merah, cabai, tomat\n\n🟡 Bumbu Kuning:\n- Kunyit, jahe, lengkuas\n\nSemua bisa dihaluskan atau ditumis!',
    
    'menyimpan makanan': 'Cara Menyimpan Makanan:\n\n❄️ Kulkas (0-4°C):\n- Sayuran: 3-7 hari\n- Daging mentah: 1-2 hari\n- Makanan matang: 3-4 hari\n\n🧊 Freezer (-18°C):\n- Daging: 3-6 bulan\n- Sayuran blanched: 8-12 bulan\n- Makanan matang: 2-3 bulan'
};

function sendMessage() {
    console.log('=== sendMessage called ===');
    const input = document.getElementById('ai-chat-input');
    if (!input) {
        console.error('AI chat input not found!');
        alert('Error: Input tidak ditemukan. Silakan refresh halaman.');
        return;
    }
    
    const message = input.value.trim();
    console.log('Message:', message);
    
    if (message === '') {
        console.log('Empty message, returning');
        return;
    }
    
    try {
        // Add user message
        console.log('Adding user message...');
        addChatMessage(message, true);
        input.value = '';
        
        // Show typing indicator
        console.log('Showing typing indicator...');
        showTypingIndicator();
        
        // Simulate AI response with more realistic delay
        setTimeout(() => {
            console.log('Generating AI response...');
            removeTypingIndicator();
            const response = generateAIResponse(message);
            console.log('AI Response:', response);
            addChatMessage(response, false);
        }, 1000 + Math.random() * 1000);
    } catch (error) {
        console.error('Error in sendMessage:', error);
        alert('Error: ' + error.message);
    }
}

// Export to window immediately
window.sendMessage = sendMessage;
console.log('sendMessage exported to window');

// Add event listener when DOM is ready
function initializeAIChat() {
    const chatInput = document.getElementById('ai-chat-input');
    const sendBtn = document.querySelector('.ai-send-btn');
    
    console.log('Initializing AI Chat...');
    console.log('Chat Input:', chatInput);
    console.log('Send Button:', sendBtn);
    
    if (chatInput) {
        // Remove any existing listeners
        const newInput = chatInput.cloneNode(true);
        chatInput.parentNode.replaceChild(newInput, chatInput);
        
        // Enter key to send
        newInput.addEventListener('keypress', function(e) {
            console.log('Key pressed:', e.key);
            if (e.key === 'Enter') {
                e.preventDefault();
                console.log('Enter pressed, calling sendMessage');
                sendMessage();
            }
        });
        
        console.log('✓ AI chat input initialized');
    } else {
        console.error('✗ AI chat input NOT found!');
    }
    
    if (sendBtn) {
        // Remove any existing listeners
        const newBtn = sendBtn.cloneNode(true);
        sendBtn.parentNode.replaceChild(newBtn, sendBtn);
        
        newBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Send button clicked');
            sendMessage();
        });
        console.log('✓ AI send button initialized');
    } else {
        console.error('✗ AI send button NOT found!');
    }
}

// Try multiple initialization methods
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAIChat);
} else {
    // DOM already loaded
    initializeAIChat();
}

// Also try after a short delay as backup
setTimeout(initializeAIChat, 1000);

function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    console.log('=== GENERATE AI RESPONSE ===');
    console.log('Original message:', message);
    console.log('Lowercase:', lowerMessage);
    
    // TEST: Check if aiRecipes exists
    if (typeof aiRecipes === 'undefined') {
        console.error('ERROR: aiRecipes is undefined!');
        return 'Maaf, database resep belum ter-load. Silakan refresh halaman.';
    }
    
    console.log('aiRecipes exists:', typeof aiRecipes);
    console.log('aiRecipes keys:', Object.keys(aiRecipes));
    
    // Save to conversation history
    conversationContext.conversationHistory.push({
        user: message,
        timestamp: new Date()
    });
    
    // PRIORITY 1: Check for recipe keywords FIRST (before greeting)
    console.log('=== CHECKING RECIPES ===');
    
    // Simple direct check for common requests
    if (lowerMessage.includes('ayam')) {
        console.log('MATCH: ayam detected');
        const recipe = aiRecipes['ayam goreng'];
        if (recipe) {
            console.log('Recipe found:', recipe.title);
            return `Oke! Resep ayam nih! 🍗\n\n` + formatRecipe(recipe);
        } else {
            console.error('Recipe ayam goreng not found in aiRecipes');
            return 'Maaf, resep ayam belum tersedia.';
        }
    }
    
    if (lowerMessage.includes('ikan')) {
        console.log('MATCH: ikan detected');
        const recipe = aiRecipes['ikan'];
        if (recipe) {
            return `Siap! Resep ikan nih! 🐟\n\n` + formatRecipe(recipe);
        }
    }
    
    if (lowerMessage.includes('sayur')) {
        console.log('MATCH: sayur detected');
        const recipe = aiRecipes['sayur'];
        if (recipe) {
            return `Oke! Resep sayur nih! 🥬\n\n` + formatRecipe(recipe);
        }
    }
    
    if (lowerMessage.includes('daging')) {
        console.log('MATCH: daging detected');
        const recipe = aiRecipes['daging'];
        if (recipe) {
            return `Siap! Resep daging nih! 🥩\n\n` + formatRecipe(recipe);
        }
    }
    
    // Loop through all recipes
    for (const [keyword, recipe] of Object.entries(aiRecipes)) {
        if (lowerMessage.includes(keyword)) {
            console.log('MATCH: Found recipe keyword:', keyword);
            conversationContext.lastTopic = keyword;
            return `Oke! Ini resep ${keyword}! 😋\n\n` + formatRecipe(recipe);
        }
    }
    
    console.log('No recipe match found');
    
    // Extract user name if mentioned
    if (lowerMessage.includes('nama saya') || lowerMessage.includes('aku')) {
        const nameMatch = message.match(/nama saya (\w+)|aku (\w+)/i);
        if (nameMatch) {
            conversationContext.userName = nameMatch[1] || nameMatch[2];
        }
    }
    
    // Greeting responses - more natural (AFTER recipe check)
    if (lowerMessage.includes('halo') || lowerMessage.includes('hai') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        console.log('MATCH: Greeting');
        const greetings = [
            `Halo! 👋 Senang bertemu dengan Anda! Saya Dellusep, asisten masak virtual Anda. Hari ini mau masak apa nih?`,
            `Hai! 😊 Wah, ada yang mau masak nih! Saya Dellusep, siap bantu Anda menemukan resep yang pas. Lagi pengen masak apa?`,
            `Hey! 🌟 Saya Dellusep, teman masak Anda! Mau cari resep atau butuh saran menu? Cerita aja, saya dengerin!`
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    // Thank you responses - more personal
    if (lowerMessage.includes('terima kasih') || lowerMessage.includes('thanks') || lowerMessage.includes('makasih')) {
        const thanks = [
            `Sama-sama! 😊 Senang banget bisa bantu! Kalau nanti mau masak lagi, langsung chat aja ya. Saya selalu di sini!`,
            `Wah, sama-sama! 🤗 Semoga masakannya enak ya! Kalau ada yang mau ditanyain lagi, jangan sungkan!`,
            `Dengan senang hati! ✨ Nanti kalau udah jadi, cerita dong gimana hasilnya! Atau mau coba resep lain?`
        ];
        return thanks[Math.floor(Math.random() * thanks.length)];
    }
    
    // Check for specific ingredients mentioned
    const ingredients = ['ayam', 'daging', 'ikan', 'udang', 'sayur', 'tomat', 'bawang', 'cabai', 'telur', 'tahu', 'tempe'];
    const mentionedIngredients = ingredients.filter(ing => lowerMessage.includes(ing));
    
    if (mentionedIngredients.length > 0 && (lowerMessage.includes('punya') || lowerMessage.includes('ada'))) {
        conversationContext.lastTopic = 'ingredients';
        return `Oh, Anda punya ${mentionedIngredients.join(', ')}? Wah, banyak pilihan nih! 🤔\n\nSaya punya beberapa ide:\n\n${getSuggestionsForIngredients(mentionedIngredients)}\n\nMau yang mana? Atau mau saya kasih resep lengkapnya?`;
    }
    
    
    // Check for tips with conversational tone
    for (const [keyword, tip] of Object.entries(aiTips)) {
        if (lowerMessage.includes(keyword)) {
            conversationContext.lastTopic = 'tips';
            return `Oke, mau tau ${keyword}? Saya kasih tau nih! 💡\n\n${tip}\n\nGimana? Ada yang mau ditanyain lagi?`;
        }
    }
    
    // Question about difficulty
    if (lowerMessage.includes('susah') || lowerMessage.includes('sulit') || lowerMessage.includes('ribet')) {
        return `Tenang! Saya ngerti kok kalau kadang masak itu terasa ribet 😅\n\nMau saya cariin resep yang:\n• Super gampang (10-15 menit)\n• Bahan sedikit\n• Pasti berhasil\n\nMisalnya: Nasi Goreng, Tumis Kangkung, atau Telur Dadar isi. Mau yang mana?`;
    }
    
    // Question about time
    if (lowerMessage.includes('cepat') || lowerMessage.includes('kilat') || lowerMessage.includes('menit')) {
        return `Butuh resep cepat? Saya punya! ⚡\n\n⏱️ 10 Menit:\n• Tumis Kangkung\n• Telur Orak-arik\n\n⏱️ 20 Menit:\n• Nasi Goreng\n• Mie Goreng\n• Capcay\n\n⏱️ 30 Menit:\n• Ayam Goreng Tepung\n• Ikan Goreng Sambal\n\nMau yang mana? Atau ada preferensi bahan tertentu?`;
    }
    
    // Diet and healthy
    if (lowerMessage.includes('diet') || lowerMessage.includes('sehat') || lowerMessage.includes('kalori')) {
        return `Wah, lagi program sehat ya? Keren! 💪\n\nSaya punya menu sehat yang tetap enak:\n\n🥗 Rendah Kalori:\n• Salad Sayur + Grilled Chicken\n• Pepes Ikan\n• Tumis Sayuran\n\n🍚 Karbohidrat Sehat:\n• Nasi Merah\n• Kentang Rebus\n• Oatmeal\n\n🥑 Lemak Baik:\n• Alpukat\n• Kacang-kacangan\n\nMau resep lengkap yang mana?`;
    }
    
    // Beginner questions
    if (lowerMessage.includes('pemula') || lowerMessage.includes('baru belajar') || lowerMessage.includes('belum bisa')) {
        return `Wah, baru mulai belajar masak? Keren banget! 🌟\n\nJangan khawatir, saya akan bantu dari awal. Ini resep paling gampang buat pemula:\n\n⭐ Level 1 (Pasti Berhasil):\n• Nasi Goreng - tinggal aduk-aduk!\n• Telur Dadar - cuma kocok & goreng\n• Tumis Kangkung - 10 menit jadi\n\n⭐ Level 2 (Agak Menantang):\n• Ayam Goreng Tepung\n• Capcay\n• Sop Sayuran\n\nMau mulai dari yang mana? Saya akan kasih step by step yang detail!`;
    }
    
    // Follow-up questions
    if (lowerMessage.includes('lalu') || lowerMessage.includes('terus') || lowerMessage.includes('selanjutnya')) {
        if (conversationContext.lastTopic) {
            return `Oh iya, lanjutan dari tadi ya! 😊\n\nKalau udah selesai langkah itu, tinggal:\n• Cek bumbu, cicip dulu\n• Masak sampai matang sempurna\n• Angkat dan sajikan hangat\n\nAda yang masih bingung? Tanya aja!`;
        }
    }
    
    // Asking for alternatives
    if (lowerMessage.includes('lain') || lowerMessage.includes('alternatif') || lowerMessage.includes('ganti')) {
        return `Mau cari alternatif? Boleh banget! 🔄\n\nKasih tau saya:\n• Bahan apa yang mau diganti?\n• Atau mau resep yang beda total?\n\nContoh: "Ganti ayam dengan ikan" atau "Ada resep lain selain nasi goreng?"\n\nSaya siap bantu!`;
    }
    
    // Price/budget questions
    if (lowerMessage.includes('murah') || lowerMessage.includes('hemat') || lowerMessage.includes('budget')) {
        return `Mau masak yang hemat? Saya punya solusinya! 💰\n\n💵 Menu Hemat Meriah:\n• Tempe Goreng Tepung (Rp 5.000)\n• Tumis Kangkung (Rp 8.000)\n• Telur Balado (Rp 10.000)\n• Nasi Goreng Sederhana (Rp 12.000)\n\nSemuanya enak, bergizi, dan ramah kantong! Mau resep yang mana?`;
    }
    
    // Asking about portions
    if (lowerMessage.includes('porsi') || lowerMessage.includes('orang') || lowerMessage.includes('banyak')) {
        return `Mau masak untuk berapa orang nih? 👨‍👩‍👧‍👦\n\nKasih tau saya jumlahnya, nanti saya sesuaikan takarannya!\n\nContoh:\n• "Untuk 2 orang"\n• "Untuk keluarga 5 orang"\n• "Untuk acara 20 orang"\n\nBiar pas porsinya!`;
    }
    
    // General recipe request
    if (lowerMessage.includes('resep')) {
        return `Mau cari resep? Oke! 🍳\n\nBiar lebih pas, kasih tau saya:\n\n1️⃣ Mau masak apa?\n   (Ayam, Ikan, Sayur, Dessert, dll)\n\n2️⃣ Tingkat kesulitan?\n   (Mudah, Sedang, atau Menantang)\n\n3️⃣ Waktu yang tersedia?\n   (Cepat/Santai)\n\nAtau langsung aja sebutin, misalnya: "Resep ayam goreng yang gampang"`;
    }
    
    // Asking about ingredients
    if (lowerMessage.includes('bahan')) {
        return `Mau tau bahan-bahannya? Atau mau cari resep dari bahan yang ada? 🛒\n\nKalau mau cari resep dari bahan yang Anda punya, sebutin aja:\n"Saya punya ayam, tomat, sama bawang"\n\nNanti saya cariin resep yang cocok! Atau mau saya kasih list bahan untuk resep tertentu?`;
    }
    
    // Confused or unclear
    if (lowerMessage.includes('bingung') || lowerMessage.includes('gimana') || lowerMessage.includes('?')) {
        return `Wah, ada yang bikin bingung ya? Gapapa, santai! 😊\n\nCoba cerita lebih detail:\n• Lagi di step mana?\n• Atau mau tanya tentang apa?\n\nSaya akan bantu sejelas mungkin! Atau mau saya jelasin dari awal?`;
    }
    
    // Default - more conversational
    const defaultResponses = [
        `Hmm, saya kurang nangkep nih 🤔\n\nCoba tanya dengan cara lain? Misalnya:\n• "Resep ayam goreng"\n• "Tips memasak untuk pemula"\n• "Menu sehat untuk diet"\n\nAtau cerita aja mau masak apa, saya bantu!`,
        
        `Wah, maaf saya belum paham maksudnya 😅\n\nMau saya bantu apa nih? Saya bisa:\n✨ Kasih resep lengkap\n💡 Sharing tips masak\n🥗 Saran menu sehat\n⏱️ Resep cepat\n\nTanya aja yang spesifik ya!`,
        
        `Hmm, kayaknya saya perlu info lebih nih 🤗\n\nBiar saya bisa bantu lebih baik, coba kasih tau:\n• Mau masak apa?\n• Atau butuh tips tentang apa?\n\nSaya siap dengerin!`
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function getSuggestionsForIngredients(ingredients) {
    const suggestions = [];
    
    if (ingredients.includes('ayam')) {
        suggestions.push('• Ayam Goreng Crispy\n• Ayam Bakar Madu\n• Ayam Rica-Rica');
    }
    if (ingredients.includes('daging')) {
        suggestions.push('• Beef Teriyaki\n• Rendang\n• Daging Lada Hitam');
    }
    if (ingredients.includes('ikan')) {
        suggestions.push('• Ikan Goreng Sambal Matah\n• Pepes Ikan\n• Ikan Bakar');
    }
    if (ingredients.includes('sayur') || ingredients.includes('tomat') || ingredients.includes('bawang')) {
        suggestions.push('• Capcay\n• Tumis Sayuran\n• Sayur Asem');
    }
    if (ingredients.includes('telur')) {
        suggestions.push('• Telur Balado\n• Telur Dadar Isi\n• Telur Ceplok Kecap');
    }
    
    return suggestions.join('\n\n') || '• Nasi Goreng\n• Mie Goreng\n• Tumis Campur';
}

function formatRecipe(recipe) {
    return `📖 ${recipe.title}\n\n⏰ Waktu: ${recipe.time}\n📊 Tingkat: ${recipe.difficulty}\n\n🛒 Bahan-bahan:\n${recipe.ingredients.map(ing => `• ${ing}`).join('\n')}\n\n👨‍🍳 Cara Membuat:\n${recipe.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}\n\n✨ Selamat mencoba! Jika ada pertanyaan, tanya saja!`;
}

function addChatMessage(message, isUser) {
    const messagesContainer = document.getElementById('ai-chat-messages');
    
    if (!messagesContainer) {
        console.error('Messages container not found!');
        return;
    }
    
    console.log(`Adding ${isUser ? 'user' : 'AI'} message:`, message);
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${isUser ? 'user-message' : ''}`;
    
    messageDiv.innerHTML = `
        <div class="ai-avatar">
            <i class="fas fa-${isUser ? 'user' : 'robot'}"></i>
        </div>
        <div class="ai-message-content">
            ${!isUser ? '<p class="font-semibold text-purple-400 mb-1">Dellusep AI</p>' : ''}
            <p style="white-space: pre-line;">${message}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('ai-chat-messages');
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'ai-message typing-indicator-container';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="ai-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="ai-message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

function sendSuggestion(suggestion) {
    console.log('=== SEND SUGGESTION ===');
    console.log('Suggestion:', suggestion);
    
    const input = document.getElementById('ai-chat-input');
    if (!input) {
        console.error('Input not found!');
        alert('Error: Input tidak ditemukan. Refresh halaman.');
        return;
    }
    
    input.value = suggestion;
    console.log('Input value set to:', suggestion);
    
    // Small delay to ensure value is set
    setTimeout(() => {
        if (typeof sendMessage === 'function') {
            console.log('Calling sendMessage...');
            sendMessage();
        } else {
            console.error('sendMessage function not found!');
            alert('Error: Fungsi tidak ditemukan. Refresh halaman.');
        }
    }, 100);
}

// Export immediately
window.sendSuggestion = sendSuggestion;
console.log('sendSuggestion exported to window');

function clearChat() {
    conversationContext = {
        lastTopic: null,
        userName: null,
        preferences: [],
        conversationHistory: []
    };
    
    const messagesContainer = document.getElementById('ai-chat-messages');
    messagesContainer.innerHTML = `
        <div class="ai-message">
            <div class="ai-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="ai-message-content">
                <p class="font-semibold text-purple-400 mb-1">Dellusep AI</p>
                <p>Chat sudah bersih! ✨ Oke, kita mulai dari awal lagi ya! 

Mau ngobrol tentang apa nih? Resep baru? Tips masak? Atau lagi bingung mau masak apa? Saya siap bantu! 😊</p>
                <div class="ai-suggestions">
                    <button class="ai-suggestion-btn" onclick="sendSuggestion('Kasih resep ayam goreng yang crispy dong')">
                        🍗 Ayam crispy
                    </button>
                    <button class="ai-suggestion-btn" onclick="sendSuggestion('Mau masak sayur yang enak')">
                        🥗 Sayur enak
                    </button>
                    <button class="ai-suggestion-btn" onclick="sendSuggestion('Ada resep cepat gak? Lagi mepet waktu')">
                        ⏱️ Resep kilat
                    </button>
                    <button class="ai-suggestion-btn" onclick="sendSuggestion('Tips biar masakan enak')">
                        💡 Tips masak
                    </button>
                </div>
            </div>
        </div>
    `;
}

window.sendMessage = sendMessage;
window.sendSuggestion = sendSuggestion;
window.clearChat = clearChat;
window.testRecipe = testRecipe;

console.log('=== ALL FUNCTIONS EXPORTED ===');
console.log('window.sendMessage:', typeof window.sendMessage);
console.log('window.sendSuggestion:', typeof window.sendSuggestion);
console.log('window.clearChat:', typeof window.clearChat);

// ===== NOTIFICATION SYSTEM =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.innerHTML = `
        <i class="fas fa-check-circle mr-2"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
        z-index: 10000;
        animation: slideUp 0.4s ease-out;
        display: flex;
        align-items: center;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.4s ease-out';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { transform: translateX(-50%) translateY(100px); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

console.log('All features loaded successfully! 🚀');
console.log('Dellusep AI initialized and ready!');

// Test if functions are accessible
if (typeof sendMessage === 'function') {
    console.log('✓ sendMessage function is defined');
} else {
    console.error('✗ sendMessage function is NOT defined');
}

if (typeof window.sendMessage === 'function') {
    console.log('✓ window.sendMessage is accessible');
} else {
    console.error('✗ window.sendMessage is NOT accessible');
}


// Test Recipe Function
function testRecipe() {
    console.log('=== TEST RECIPE FUNCTION ===');
    const input = document.getElementById('ai-chat-input');
    if (input) {
        input.value = 'resep ayam goreng';
        console.log('Input set to: resep ayam goreng');
        setTimeout(() => {
            if (typeof sendMessage === 'function') {
                sendMessage();
            } else {
                alert('sendMessage not found!');
            }
        }, 100);
    } else {
        alert('Input element not found!');
    }
}

window.testRecipe = testRecipe;

console.log('=== DELLUSEP AI FULLY LOADED ===');
console.log('Ready to use! Try clicking suggestion buttons or type a message.');

// ===== CATEGORY NAVIGATION LINKS =====
document.addEventListener('DOMContentLoaded', function() {
    // Category navigation from dropdown menu
    document.querySelectorAll('.category-nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            const categoryName = this.querySelector('span').textContent;
            
            console.log('Category nav clicked:', category, categoryName);
            
            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
            
            // Show category products directly
            showCategoryProducts(category, categoryName);
        });
    });
    
    console.log('✓ Category navigation links initialized');
});

// Enhanced category products loaded from products-data.js

// Update showCategoryProducts to use enhanced data
function showCategoryProductsEnhanced(category, categoryName) {
    const categoriesSection = document.getElementById('categories');
    const categoryProductsSection = document.getElementById('category-products');
    const categoryTitle = document.getElementById('category-title');
    const productsGrid = document.getElementById('category-products-grid');
    
    // Hide categories, show products
    categoriesSection.classList.add('hidden');
    categoryProductsSection.classList.remove('hidden');
    
    // Update title with emoji
    const emoji = getCategoryEmoji(category);
    categoryTitle.textContent = `${emoji} Produk ${categoryName}`;
    
    // Load products from enhanced data
    const products = enhancedCategoryProducts[category] || categoryProducts[category] || [];
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card-enhanced category-product-card" 
             data-product-name="${product.name}" 
             data-product-price="${product.price}" 
             data-product-image="${product.image}"
             data-product-description="${product.description || 'Produk berkualitas tinggi'}"
             data-product-rating="${product.rating}">
            <div class="product-image-wrapper">
                <div class="product-badge-enhanced fresh">
                    <i class="fas fa-star mr-1"></i>POPULER
                </div>
                <img src="${product.image}" alt="${product.name}" class="product-image-enhanced">
                <div class="product-overlay">
                    <i class="fas fa-eye text-3xl"></i>
                    <p class="mt-2">Lihat Detail</p>
                </div>
            </div>
            <div class="product-content-enhanced">
                <div class="product-category">${getCategoryEmoji(category)} ${categoryName}</div>
                <h3 class="product-title-enhanced">${product.name}</h3>
                <p class="product-desc">${product.description || 'Produk segar berkualitas tinggi pilihan terbaik untuk keluarga'}</p>
                <div class="flex items-center mb-3">
                    <div class="flex text-yellow-400 text-sm">
                        ${'<i class="fas fa-star"></i>'.repeat(product.rating)}
                        ${'<i class="far fa-star"></i>'.repeat(5-product.rating)}
                    </div>
                    <span class="text-sm text-gray-500 ml-2">(${Math.floor(Math.random() * 100 + 50)} ulasan)</span>
                </div>
                <div class="product-price-section">
                    <div>
                        <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                    </div>
                </div>
                <button class="add-to-cart-btn-enhanced" onclick="event.preventDefault(); event.stopPropagation();">
                    <i class="fas fa-cart-plus mr-2"></i>
                    <span>Tambah ke Keranjang</span>
                </button>
            </div>
        </div>
    `).join('');
    
    // Scroll to section
    setTimeout(() => {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = categoryProductsSection.offsetTop - navHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }, 100);
}

// Override the original function
window.showCategoryProducts = showCategoryProductsEnhanced;

// ===== PRODUCT FILTER FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    // Product filter from dropdown menu
    document.querySelectorAll('.product-filter-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const filter = this.getAttribute('data-filter');
            const filterName = this.querySelector('span').textContent;
            
            console.log('Product filter clicked:', filter, filterName);
            
            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
            
            // Show filtered products
            showFilteredProducts(filter, filterName);
        });
    });
    
    console.log('✓ Product filter links initialized');
});

// Product data for different filters
const filteredProducts = {
    organik: [
        { name: 'Bayam Organik', price: 18000, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400', rating: 5, category: 'Sayuran' },
        { name: 'Apel Organik', price: 42000, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400', rating: 5, category: 'Buah' },
        { name: 'Ayam Organik', price: 65000, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400', rating: 5, category: 'Protein' },
        { name: 'Roti Gandum Organik', price: 25000, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', rating: 4, category: 'Roti' },
        { name: 'Susu Organik', price: 35000, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', rating: 5, category: 'Dairy' },
        { name: 'Telur Organik', price: 45000, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400', rating: 5, category: 'Telur' },
    ],
    terbaru: [
        { name: 'Kale Super Green', price: 28000, image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400', rating: 5, category: 'Sayuran' },
        { name: 'Dragon Fruit', price: 55000, image: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=400', rating: 4, category: 'Buah' },
        { name: 'Salmon Norway', price: 125000, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400', rating: 5, category: 'Protein' },
        { name: 'Sourdough Bread', price: 32000, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', rating: 5, category: 'Roti' },
        { name: 'Greek Yogurt', price: 28000, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', rating: 5, category: 'Dairy' },
        { name: 'Telur Omega 3', price: 48000, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400', rating: 5, category: 'Telur' },
    ]
};

function showFilteredProducts(filter, filterName) {
    const categoriesSection = document.getElementById('categories');
    const categoryProductsSection = document.getElementById('category-products');
    const categoryTitle = document.getElementById('category-title');
    const productsGrid = document.getElementById('category-products-grid');
    
    // Hide categories, show products
    categoriesSection.classList.add('hidden');
    categoryProductsSection.classList.remove('hidden');
    
    // Update title with appropriate icon
    const filterIcons = {
        'organik': '🌱',
        'terbaru': '🆕'
    };
    const icon = filterIcons[filter] || '🛒';
    categoryTitle.textContent = `${icon} ${filterName}`;
    
    // Load filtered products
    const products = filteredProducts[filter] || [];
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card-enhanced" data-product-name="${product.name}" data-product-price="${product.price}" data-product-image="${product.image}">
            <div class="product-image-wrapper">
                <div class="product-badge-enhanced ${filter === 'organik' ? 'fresh' : 'new'}">
                    <i class="fas fa-${filter === 'organik' ? 'leaf' : 'sparkles'} mr-1"></i>${filter === 'organik' ? 'ORGANIK' : 'BARU'}
                </div>
                <img src="${product.image}" alt="${product.name}" class="product-image-enhanced">
                <div class="product-overlay">
                    <i class="fas fa-eye text-3xl"></i>
                    <p class="mt-2">Lihat Detail</p>
                </div>
            </div>
            <div class="product-content-enhanced">
                <div class="product-category">${getCategoryEmojiByName(product.category)} ${product.category}</div>
                <h3 class="product-title-enhanced">${product.name}</h3>
                <p class="product-desc">${filter === 'organik' ? 'Produk organik berkualitas tinggi tanpa pestisida' : 'Produk terbaru dengan kualitas premium'}</p>
                <div class="flex items-center mb-3">
                    <div class="flex text-yellow-400 text-sm">
                        ${'<i class="fas fa-star"></i>'.repeat(product.rating)}
                        ${'<i class="far fa-star"></i>'.repeat(5-product.rating)}
                    </div>
                    <span class="text-sm text-gray-500 ml-2">(${Math.floor(Math.random() * 100 + 50)} ulasan)</span>
                </div>
                <div class="product-price-section">
                    <div>
                        <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                    </div>
                </div>
                <button class="add-to-cart-btn-enhanced">
                    <i class="fas fa-cart-plus mr-2"></i>
                    <span>Tambah ke Keranjang</span>
                </button>
            </div>
        </div>
    `).join('');
    
    // Scroll to section
    setTimeout(() => {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = categoryProductsSection.offsetTop - navHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }, 100);
}

// Helper function for category emoji by name
function getCategoryEmojiByName(categoryName) {
    const emojis = {
        'Sayuran': '🥬',
        'Buah': '🍎',
        'Protein': '🥩',
        'Roti': '🍞',
        'Dairy': '🥛',
        'Telur': '🥚'
    };
    return emojis[categoryName] || '🛒';
}

// Update existing category click handlers to work with enhanced navigation
document.addEventListener('DOMContentLoaded', function() {
    // Update existing category clickable elements
    setTimeout(() => {
        document.querySelectorAll('.category-clickable').forEach(card => {
            card.addEventListener('click', function(e) {
                e.preventDefault();
                const category = this.getAttribute('data-category');
                const categoryName = this.querySelector('h3, .category-title-enhanced').textContent;
                
                console.log('Category card clicked:', category, categoryName);
                showCategoryProductsEnhanced(category, categoryName);
            });
        });
        console.log('✓ Category cards updated with enhanced navigation');
    }, 500);
});

function showEnhancedProductDetail(product) {
    // Remove existing modal
    const existingModal = document.getElementById('product-detail-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create enhanced modal
    const modal = document.createElement('div');
    modal.id = 'product-detail-modal';
    modal.className = 'product-modal-enhanced';
    modal.innerHTML = `
        <div class="modal-backdrop-enhanced" onclick="closeProductModal()"></div>
        <div class="modal-content-enhanced">
            <button class="modal-close-btn-enhanced" onclick="closeProductModal()">
                <i class="fas fa-times"></i>
            </button>
            
            <div class="modal-body-enhanced">
                <div class="modal-image-section">
                    <img src="${product.image}" alt="${product.name}" class="modal-product-image">
                    <div class="modal-image-overlay">
                        <button class="image-zoom-btn">
                            <i class="fas fa-search-plus"></i>
                        </button>
                    </div>
                </div>
                
                <div class="modal-info-section">
                    <div class="modal-header">
                        <h2 class="modal-product-title">${product.name}</h2>
                        <div class="modal-rating">
                            <div class="flex items-center">
                                <div class="flex text-yellow-400 text-lg">
                                    ${'<i class="fas fa-star"></i>'.repeat(product.rating)}
                                    ${'<i class="far fa-star"></i>'.repeat(5-product.rating)}
                                </div>
                                <span class="ml-2 text-gray-600">(${Math.floor(Math.random() * 200 + 100)} ulasan)</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="modal-price-section">
                        <div class="modal-price">Rp ${product.price.toLocaleString()}</div>
                        <div class="modal-stock">
                            <i class="fas fa-check-circle text-green-500 mr-2"></i>
                            <span class="text-green-600 font-semibold">Stok Tersedia</span>
                        </div>
                    </div>
                    
                    <div class="modal-description">
                        <h3 class="font-bold text-lg mb-3">Deskripsi Produk</h3>
                        <p class="text-gray-700 leading-relaxed">${product.description}</p>
                    </div>
                    
                    <div class="modal-features">
                        <h3 class="font-bold text-lg mb-3">Keunggulan</h3>
                        <ul class="feature-list">
                            <li><i class="fas fa-leaf text-green-500 mr-2"></i>Produk segar dan berkualitas</li>
                            <li><i class="fas fa-truck text-blue-500 mr-2"></i>Pengiriman cepat dan aman</li>
                            <li><i class="fas fa-shield-alt text-purple-500 mr-2"></i>Garansi kualitas 100%</li>
                            <li><i class="fas fa-heart text-red-500 mr-2"></i>Dipilih khusus untuk Anda</li>
                        </ul>
                    </div>
                    
                    <div class="modal-quantity-section">
                        <label class="quantity-label">Jumlah:</label>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="changeQuantity(-1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" id="modal-quantity" value="1" min="1" max="99" class="quantity-input">
                            <button class="quantity-btn" onclick="changeQuantity(1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class="modal-actions">
                        <button class="modal-add-to-cart-btn" onclick="addToCartFromModal('${product.name}', ${product.price}, '${product.image}')">
                            <i class="fas fa-cart-plus mr-2"></i>
                            Tambahkan ke Keranjang
                        </button>
                        <button class="modal-buy-now-btn" onclick="buyNowFromModal('${product.name}', ${product.price}, '${product.image}')">
                            <i class="fas fa-bolt mr-2"></i>
                            Beli Sekarang
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal appearance
    setTimeout(() => {
        modal.classList.add('modal-show');
    }, 10);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('product-detail-modal');
    if (modal) {
        modal.classList.remove('modal-show');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

function changeQuantity(change) {
    const quantityInput = document.getElementById('modal-quantity');
    if (quantityInput) {
        let currentValue = parseInt(quantityInput.value) || 1;
        let newValue = currentValue + change;
        
        if (newValue < 1) newValue = 1;
        if (newValue > 99) newValue = 99;
        
        quantityInput.value = newValue;
    }
}

function addToCartFromModal(productName, price, image) {
    const quantity = parseInt(document.getElementById('modal-quantity').value) || 1;
    
    // Add multiple items to cart
    for (let i = 0; i < quantity; i++) {
        addToCart({
            name: productName,
            price: price,
            image: image
        });
    }
    
    // Show success message
    showNotification(`${quantity}x ${productName} berhasil ditambahkan ke keranjang!`);
    
    // Close modal
    closeProductModal();
}

function buyNowFromModal(productName, price, image) {
    const quantity = parseInt(document.getElementById('modal-quantity').value) || 1;
    
    // Add to cart first
    for (let i = 0; i < quantity; i++) {
        addToCart({
            name: productName,
            price: price,
            image: image
        });
    }
    
    // Close modal
    closeProductModal();
    
    // Navigate to checkout
    setTimeout(() => {
        proceedToCheckout();
    }, 300);
}

// Close modal when clicking outside or pressing Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

console.log('✓ Enhanced product detail functionality initialized');

// Make sure addToCartFromModal works with enhanced modal
window.addToCartFromModal = function(name, price, image) {
    const quantity = parseInt(document.getElementById('modal-quantity')?.value) || 1;
    
    for (let i = 0; i < quantity; i++) {
        addToCart({
            name: name,
            price: parseInt(price),
            image: image
        });
    }
    
    showNotification(`${quantity}x ${name} ditambahkan ke keranjang!`);
    closeProductModal();
};

window.closeProductDetail = closeProductModal;
window.changeQuantity = changeQuantity;
window.buyNowFromModal = buyNowFromModal;

console.log('✓ All product functions exported to window');

// ===== CONTACT FORM FUNCTIONALITY =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: this.querySelector('[name="name"]').value,
            email: this.querySelector('[name="email"]').value,
            subject: this.querySelector('[name="subject"]').value,
            message: this.querySelector('[name="message"]').value
        };
        
        const submitBtn = this.querySelector('.contact-submit-btn');
        const originalHTML = submitBtn.innerHTML;
        
        // Show loading
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Mengirim...';
        submitBtn.disabled = true;
        
        // Simulate sending
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i>Terkirim!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            showNotification(`Terima kasih ${formData.name}! Pesan Anda sudah terkirim. Kami akan segera menghubungi Anda.`);
            
            // Reset form
            setTimeout(() => {
                contactForm.reset();
                submitBtn.innerHTML = originalHTML;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 2000);
        }, 1500);
    });
    
    console.log('✓ Contact form initialized');
}

// ===== NEWSLETTER FUNCTIONALITY =====
document.querySelectorAll('.newsletter-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const input = this.previousElementSibling;
        const email = input.value.trim();
        
        if (!email || !email.includes('@')) {
            alert('Masukkan email yang valid!');
            return;
        }
        
        const originalHTML = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        this.disabled = true;
        
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-check"></i> Berhasil!';
            showNotification(`Terima kasih! Anda akan menerima penawaran spesial di ${email}`);
            
            setTimeout(() => {
                input.value = '';
                this.innerHTML = originalHTML;
                this.disabled = false;
            }, 2000);
        }, 1000);
    });
});

console.log('✓ Newsletter functionality initialized');

// ===== CHECKOUT FUNCTIONALITY =====
function proceedToCheckout() {
    if (cartItems.length === 0) {
        alert('Keranjang Anda masih kosong! Silakan tambahkan produk terlebih dahulu.');
        return;
    }
    
    // Create checkout modal
    const modal = document.createElement('div');
    modal.id = 'checkout-modal';
    modal.className = 'product-modal-enhanced modal-show';
    
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const ongkir = 20000;
    const diskon = subtotal > 100000 ? 10000 : 0;
    const total = subtotal + ongkir - diskon;
    
    modal.innerHTML = `
        <div class="modal-backdrop-enhanced" onclick="closeCheckoutModal()"></div>
        <div class="modal-content-enhanced" style="max-width: 1000px;">
            <button class="modal-close-btn-enhanced" onclick="closeCheckoutModal()">
                <i class="fas fa-times"></i>
            </button>
            
            <div class="p-8">
                <h2 class="text-3xl font-bold mb-8 text-center">
                    <i class="fas fa-shopping-bag mr-3 text-purple-400"></i>Checkout
                </h2>
                
                <div class="grid md:grid-cols-2 gap-8">
                    <!-- Left: Shipping Info -->
                    <div>
                        <h3 class="text-xl font-bold mb-4 text-gray-800">Informasi Pengiriman</h3>
                        <form id="checkout-form" class="space-y-4">
                            <div>
                                <label class="block text-sm font-semibold mb-2 text-gray-700">Nama Lengkap</label>
                                <input type="text" name="fullname" class="contact-input" placeholder="Nama penerima" required>
                            </div>
                            <div>
                                <label class="block text-sm font-semibold mb-2 text-gray-700">Nomor Telepon</label>
                                <input type="tel" name="phone" class="contact-input" placeholder="+62 812-xxxx-xxxx" required>
                            </div>
                            <div>
                                <label class="block text-sm font-semibold mb-2 text-gray-700">Alamat Lengkap</label>
                                <textarea name="address" rows="3" class="contact-input" placeholder="Jalan, RT/RW, Kelurahan, Kecamatan" required></textarea>
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-semibold mb-2 text-gray-700">Kota</label>
                                    <input type="text" name="city" class="contact-input" placeholder="Jakarta" required>
                                </div>
                                <div>
                                    <label class="block text-sm font-semibold mb-2 text-gray-700">Kode Pos</label>
                                    <input type="text" name="postal" class="contact-input" placeholder="12345" required>
                                </div>
                            </div>
                            <div>
                                <label class="block text-sm font-semibold mb-2 text-gray-700">Pilih Ekspedisi</label>
                                <select name="expedition" class="contact-input" required>
                                    <option value="">Pilih ekspedisi...</option>
                                    <option value="jne">JNE Regular (Rp 15.000 - 2 hari)</option>
                                    <option value="jnt">J&T Express (Rp 12.000 - 2-3 hari)</option>
                                    <option value="sicepat">SiCepat BEST (Rp 20.000 - Same Day)</option>
                                    <option value="grab">GrabExpress (Rp 25.000 - 2-4 jam)</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-semibold mb-2 text-gray-700">Metode Pembayaran</label>
                                <select name="payment" class="contact-input" required>
                                    <option value="">Pilih metode...</option>
                                    <option value="transfer">Transfer Bank</option>
                                    <option value="ewallet">E-Wallet (GoPay, OVO, Dana)</option>
                                    <option value="cod">COD (Bayar di Tempat)</option>
                                    <option value="cc">Kartu Kredit/Debit</option>
                                </select>
                            </div>
                        </form>
                    </div>
                    
                    <!-- Right: Order Summary -->
                    <div>
                        <h3 class="text-xl font-bold mb-4 text-gray-800">Ringkasan Pesanan</h3>
                        <div class="checkout-summary">
                            <div class="checkout-items">
                                ${cartItems.map(item => `
                                    <div class="checkout-item">
                                        <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
                                        <div class="flex-1">
                                            <p class="font-semibold text-gray-800">${item.name}</p>
                                            <p class="text-sm text-gray-500">${item.quantity}x Rp ${item.price.toLocaleString()}</p>
                                        </div>
                                        <p class="font-bold text-purple-400">Rp ${(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                `).join('')}
                            </div>
                            
                            <div class="checkout-totals">
                                <div class="checkout-row">
                                    <span class="text-gray-600">Subtotal (${cartItems.reduce((sum, item) => sum + item.quantity, 0)} item)</span>
                                    <span class="font-semibold text-gray-800">Rp ${subtotal.toLocaleString()}</span>
                                </div>
                                <div class="checkout-row">
                                    <span class="text-gray-600">Ongkir</span>
                                    <span class="font-semibold text-gray-800">Rp ${ongkir.toLocaleString()}</span>
                                </div>
                                ${diskon > 0 ? `
                                <div class="checkout-row">
                                    <span class="text-green-600">Diskon</span>
                                    <span class="font-semibold text-green-600">- Rp ${diskon.toLocaleString()}</span>
                                </div>
                                ` : ''}
                                <div class="checkout-row-total">
                                    <span class="text-lg font-bold text-gray-800">Total</span>
                                    <span class="text-2xl font-bold text-purple-600">Rp ${total.toLocaleString()}</span>
                                </div>
                            </div>
                            
                            <button type="button" onclick="processCheckout()" class="checkout-btn-final">
                                <i class="fas fa-lock mr-2"></i>Bayar Sekarang
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.remove('modal-show');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

function processCheckout() {
    const form = document.getElementById('checkout-form');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show processing
    const btn = document.querySelector('.checkout-btn-final');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Memproses Pembayaran...';
    btn.disabled = true;
    
    setTimeout(() => {
        // Generate order number
        const orderNumber = 'PKU' + Date.now().toString().slice(-9);
        
        // Clear cart
        cartItems = [];
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        updateCartBadge();
        
        // Show success
        closeCheckoutModal();
        
        showSuccessModal(orderNumber, data);
    }, 2000);
}

function showSuccessModal(orderNumber, data) {
    const modal = document.createElement('div');
    modal.className = 'product-modal-enhanced modal-show';
    modal.innerHTML = `
        <div class="modal-backdrop-enhanced" onclick="this.parentElement.remove(); document.body.style.overflow=''"></div>
        <div class="modal-content-enhanced" style="max-width: 600px;">
            <div class="p-8 text-center">
                <div class="success-icon">
                    <i class="fas fa-check-circle text-6xl text-green-500 mb-4"></i>
                </div>
                <h2 class="text-3xl font-bold mb-4 text-gray-800">Pesanan Berhasil!</h2>
                <p class="text-gray-600 mb-6">Terima kasih telah berbelanja di PanganKu</p>
                
                <div class="order-info-box">
                    <p class="text-sm text-gray-600 mb-2">Nomor Pesanan Anda:</p>
                    <p class="text-2xl font-bold text-purple-600 mb-4">${orderNumber}</p>
                    <p class="text-sm text-gray-600">Ekspedisi: <span class="font-semibold">${data.expedition.toUpperCase()}</span></p>
                    <p class="text-sm text-gray-600">Pembayaran: <span class="font-semibold">${data.payment}</span></p>
                </div>
                
                <p class="text-sm text-gray-600 mt-6 mb-6">Kami akan mengirimkan konfirmasi ke email Anda. Gunakan nomor pesanan untuk melacak pengiriman.</p>
                
                <div class="flex gap-4">
                    <button onclick="trackOrderWithNumber('${orderNumber}')" class="flex-1 py-3 bg-gradient-to-r from-purple-400 to-blue-400 text-white rounded-lg font-semibold hover:shadow-lg">
                        <i class="fas fa-truck mr-2"></i>Lacak Pesanan
                    </button>
                    <button onclick="this.closest('.product-modal-enhanced').remove(); document.body.style.overflow=''; window.scrollTo({top:0,behavior:'smooth'})" class="flex-1 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300">
                        <i class="fas fa-home mr-2"></i>Kembali
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function trackOrderWithNumber(orderNumber) {
    // Close success modal
    document.querySelectorAll('.product-modal-enhanced').forEach(m => m.remove());
    document.body.style.overflow = '';
    
    // Navigate to delivery section
    const deliverySection = document.getElementById('delivery');
    if (deliverySection) {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = deliverySection.offsetTop - navHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        // Fill tracking number
        setTimeout(() => {
            const trackingInput = document.getElementById('tracking-number');
            if (trackingInput) {
                trackingInput.value = orderNumber;
                trackOrder();
            }
        }, 500);
    }
}

// Export functions
window.proceedToCheckout = proceedToCheckout;
window.closeCheckoutModal = closeCheckoutModal;
window.processCheckout = processCheckout;
window.trackOrderWithNumber = trackOrderWithNumber;

console.log('✓ Checkout and payment functionality initialized');

// ===== CART CHECKOUT BUTTON =====
// Use event delegation since checkout button is dynamically created
document.addEventListener('click', function(e) {
    if (e.target.closest('.checkout-btn')) {
        e.preventDefault();
        console.log('Checkout button clicked');
        proceedToCheckout();
    }
});
console.log('✓ Checkout button event delegation initialized');

// ===== DELIVERY TRACKING ENHANCEMENT =====
function trackOrder() {
    const trackingNumber = document.getElementById('tracking-number').value.trim();
    const trackingResult = document.getElementById('tracking-result');
    
    if (!trackingNumber) {
        alert('Masukkan nomor resi terlebih dahulu!');
        return;
    }
    
    // Show loading
    const trackingBtn = document.querySelector('.tracking-btn');
    const originalHTML = trackingBtn.innerHTML;
    trackingBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Melacak...';
    trackingBtn.disabled = true;
    
    setTimeout(() => {
        trackingResult.classList.remove('hidden');
        trackingBtn.innerHTML = originalHTML;
        trackingBtn.disabled = false;
        
        // Scroll to result
        trackingResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        showNotification('Pesanan Anda sedang dalam perjalanan! 🚚');
    }, 1500);
}

// Make trackOrder global
window.trackOrder = trackOrder;

console.log('✓ Delivery tracking initialized');

// ===== SEARCH FUNCTIONALITY =====
const searchInputDreamyBtn = document.querySelector('.search-btn-dreamy');
const searchInputDreamyField = document.querySelector('.search-input-dreamy');

if (searchInputDreamyBtn && searchInputDreamyField) {
    searchInputDreamyBtn.addEventListener('click', function(e) {
        e.preventDefault();
        performProductSearch();
    });
    
    searchInputDreamyField.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            performProductSearch();
        }
    });
}

function performProductSearch() {
    const query = searchInputDreamyField.value.trim().toLowerCase();
    
    if (!query) {
        showNotification('Masukkan kata kunci pencarian!');
        return;
    }
    
    // Collect all products
    const allProducts = [];
    Object.keys(enhancedCategoryProducts).forEach(category => {
        enhancedCategoryProducts[category].forEach(product => {
            allProducts.push({
                ...product,
                category: category
            });
        });
    });
    
    // Search in name and description
    const results = allProducts.filter(product => 
        product.name.toLowerCase().includes(query) || 
        (product.description && product.description.toLowerCase().includes(query))
    );
    
    displaySearchResults(query, results);
}

function displaySearchResults(query, results) {
    // Remove existing modal
    const existingModal = document.getElementById('search-results-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal
    const modal = document.createElement('div');
    modal.id = 'search-results-modal';
    modal.className = 'product-modal-enhanced';
    modal.style.zIndex = '10000';
    
    let resultsHTML = '';
    
    if (results.length > 0) {
        resultsHTML = results.map(product => {
            const productJson = JSON.stringify({
                name: product.name,
                price: product.price,
                image: product.image,
                description: product.description || 'Produk berkualitas tinggi',
                rating: product.rating
            }).replace(/"/g, '&quot;');
            
            return `
                <div class="search-result-card" data-product="${productJson}">
                    <img src="${product.image}" alt="${product.name}" class="search-result-img">
                    <div class="search-result-content">
                        <h4 class="search-result-name">${product.name}</h4>
                        <p class="search-result-cat">${getCategoryEmoji(product.category)} ${getCategoryNameForSearch(product.category)}</p>
                        <p class="search-result-desc">${product.description || 'Produk segar berkualitas tinggi'}</p>
                        <div class="search-result-footer">
                            <span class="search-result-price">Rp ${product.price.toLocaleString()}</span>
                            <div class="search-result-rating">
                                ${'★'.repeat(product.rating)}${'☆'.repeat(5-product.rating)}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    } else {
        resultsHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 64px; color: #d1d5db; margin-bottom: 20px;"></i>
                <p style="font-size: 20px; color: #6b7280; margin-bottom: 10px;">Tidak ada hasil untuk "${query}"</p>
                <p style="color: #9ca3af;">Coba kata kunci lain atau lihat semua produk</p>
            </div>
        `;
    }
    
    modal.innerHTML = `
        <div class="modal-backdrop-enhanced" onclick="closeSearchResultsModal()"></div>
        <div class="modal-content-enhanced" style="max-width: 900px; max-height: 85vh; overflow-y: auto;">
            <button class="modal-close-btn-enhanced" onclick="closeSearchResultsModal()">
                <i class="fas fa-times"></i>
            </button>
            
            <div style="padding: 30px; border-bottom: 2px solid rgba(205, 180, 219, 0.3);">
                <h2 style="font-size: 28px; font-weight: 700; margin-bottom: 10px;">
                    <i class="fas fa-search" style="color: #a78bfa; margin-right: 10px;"></i>
                    Hasil Pencarian
                </h2>
                <p style="color: #6b7280;">Ditemukan ${results.length} produk untuk "${query}"</p>
            </div>
            
            <div style="padding: 20px; display: grid; gap: 15px;">
                ${resultsHTML}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('modal-show');
    }, 10);
    
    // Add click handlers
    modal.querySelectorAll('.search-result-card').forEach(card => {
        card.addEventListener('click', function() {
            const productData = JSON.parse(this.getAttribute('data-product').replace(/&quot;/g, '"'));
            closeSearchResultsModal();
            setTimeout(() => {
                showEnhancedProductDetail(productData);
            }, 300);
        });
    });
    
    document.body.style.overflow = 'hidden';
}

function getCategoryNameForSearch(category) {
    const names = {
        'sayuran': 'Sayuran Segar',
        'buah': 'Buah-buahan',
        'protein': 'Daging & Ikan',
        'roti': 'Roti & Kue',
        'telur': 'Telur',
        'dairy': 'Dairy & Susu'
    };
    return names[category] || category;
}

function closeSearchResultsModal() {
    const modal = document.getElementById('search-results-modal');
    if (modal) {
        modal.classList.remove('modal-show');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

// Close on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeSearchResultsModal();
    }
});

window.closeSearchResultsModal = closeSearchResultsModal;

console.log('✓ Search functionality ready');

// ===== BANTUAN SECTION - FAQ & LIVE CHAT =====

// FAQ Button
document.addEventListener('click', function(e) {
    const btn = e.target.closest('.help-btn');
    if (!btn) return;
    const text = btn.textContent.trim();
    if (text.includes('FAQ')) openFAQModal();
    if (text.includes('Chat')) openLiveChatModal();
});

function openFAQModal() {
    const existing = document.getElementById('faq-modal');
    if (existing) existing.remove();

    const faqs = [
        { q: 'Bagaimana cara memesan produk?', a: 'Pilih produk yang Anda inginkan, klik "Tambah ke Keranjang", lalu klik "Checkout Sekarang" dan isi data pengiriman.' },
        { q: 'Berapa lama pengiriman?', a: 'Pengiriman reguler 2-3 hari kerja. Pengiriman same-day tersedia untuk area Jakarta dan sekitarnya.' },
        { q: 'Apakah produk dijamin segar?', a: 'Ya! Semua produk kami dijamin segar. Jika tidak puas, kami siap mengganti atau mengembalikan uang Anda.' },
        { q: 'Metode pembayaran apa saja yang tersedia?', a: 'Kami menerima Transfer Bank, E-Wallet (GoPay, OVO, Dana), COD, dan Kartu Kredit/Debit.' },
        { q: 'Bagaimana cara melacak pesanan?', a: 'Setelah checkout, Anda akan mendapat nomor resi. Masukkan nomor resi di bagian "Lacak Pesanan" pada menu Pengiriman.' },
        { q: 'Apakah bisa return/refund?', a: 'Bisa! Hubungi customer service kami dalam 24 jam setelah produk diterima jika ada masalah kualitas.' },
        { q: 'Apakah ada minimum pembelian?', a: 'Tidak ada minimum pembelian. Namun untuk gratis ongkir, minimal belanja Rp 150.000.' },
        { q: 'Bagaimana cara menggunakan Dellusep AI?', a: 'Klik menu "Dellusep AI" di navigasi, lalu ketik pertanyaan tentang resep atau bahan masakan yang Anda inginkan.' },
    ];

    const modal = document.createElement('div');
    modal.id = 'faq-modal';
    modal.className = 'product-modal-enhanced';
    modal.style.zIndex = '10000';
    modal.innerHTML = `
        <div class="modal-backdrop-enhanced" onclick="closeBantuanModal('faq-modal')"></div>
        <div class="modal-content-enhanced" style="max-width:750px;max-height:85vh;overflow-y:auto;">
            <button class="modal-close-btn-enhanced" onclick="closeBantuanModal('faq-modal')">
                <i class="fas fa-times"></i>
            </button>
            <div style="padding:30px 30px 10px">
                <h2 style="font-size:26px;font-weight:700;margin-bottom:6px;">
                    <i class="fas fa-question-circle" style="color:#f472b6;margin-right:10px;"></i>FAQ
                </h2>
                <p style="color:#6b7280;margin-bottom:24px;">Pertanyaan yang sering ditanyakan</p>
                <div style="display:flex;flex-direction:column;gap:12px;padding-bottom:30px;">
                    ${faqs.map((f, i) => `
                    <div class="faq-item" onclick="toggleFAQ(${i})" style="background:linear-gradient(135deg,rgba(205,180,219,0.1),rgba(255,200,221,0.1));border-radius:14px;border:2px solid rgba(205,180,219,0.2);overflow:hidden;cursor:pointer;transition:all 0.3s;">
                        <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;">
                            <p style="font-weight:600;color:#1f2937;margin:0;">${f.q}</p>
                            <i id="faq-icon-${i}" class="fas fa-chevron-down" style="color:#a78bfa;transition:transform 0.3s;flex-shrink:0;margin-left:12px;"></i>
                        </div>
                        <div id="faq-ans-${i}" style="display:none;padding:0 20px 16px;color:#4b5563;line-height:1.6;">${f.a}</div>
                    </div>`).join('')}
                </div>
            </div>
        </div>`;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('modal-show'), 10);
    document.body.style.overflow = 'hidden';
}

function toggleFAQ(i) {
    const ans = document.getElementById('faq-ans-' + i);
    const icon = document.getElementById('faq-icon-' + i);
    if (!ans) return;
    const open = ans.style.display === 'block';
    ans.style.display = open ? 'none' : 'block';
    icon.style.transform = open ? 'rotate(0deg)' : 'rotate(180deg)';
}

function openLiveChatModal() {
    const existing = document.getElementById('livechat-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'livechat-modal';
    modal.className = 'product-modal-enhanced';
    modal.style.zIndex = '10000';
    modal.innerHTML = `
        <div class="modal-backdrop-enhanced" onclick="closeBantuanModal('livechat-modal')"></div>
        <div class="modal-content-enhanced" style="max-width:480px;max-height:90vh;">
            <button class="modal-close-btn-enhanced" onclick="closeBantuanModal('livechat-modal')">
                <i class="fas fa-times"></i>
            </button>
            <div style="padding:30px;">
                <div style="text-align:center;margin-bottom:24px;">
                    <div style="width:70px;height:70px;background:linear-gradient(135deg,#CDB4DB,#A2D2FF);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
                        <i class="fas fa-comments" style="font-size:30px;color:white;"></i>
                    </div>
                    <h2 style="font-size:24px;font-weight:700;margin-bottom:6px;">Live Chat Support</h2>
                    <p style="color:#6b7280;">Tim kami siap membantu Anda 24/7</p>
                </div>

                <div id="chat-messages" style="height:280px;overflow-y:auto;background:#f9fafb;border-radius:14px;padding:16px;margin-bottom:16px;display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;gap:10px;align-items:flex-start;">
                        <div style="width:36px;height:36px;background:linear-gradient(135deg,#CDB4DB,#A2D2FF);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                            <i class="fas fa-robot" style="color:white;font-size:14px;"></i>
                        </div>
                        <div style="background:white;border-radius:12px 12px 12px 0;padding:12px 16px;max-width:80%;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
                            <p style="font-weight:600;color:#a78bfa;font-size:12px;margin-bottom:4px;">Support PanganKu</p>
                            <p style="color:#374151;font-size:14px;margin:0;">Halo! 👋 Selamat datang di PanganKu. Ada yang bisa kami bantu hari ini?</p>
                        </div>
                    </div>
                </div>

                <div style="display:flex;gap:10px;">
                    <input id="chat-input-live" type="text" placeholder="Ketik pesan Anda..." 
                        style="flex:1;padding:12px 16px;border:2px solid rgba(205,180,219,0.4);border-radius:12px;outline:none;font-size:14px;"
                        onkeypress="if(event.key==='Enter') sendLiveChat()">
                    <button onclick="sendLiveChat()" style="background:linear-gradient(135deg,#CDB4DB,#A2D2FF);border:none;border-radius:12px;width:48px;height:48px;cursor:pointer;display:flex;align-items:center;justify-content:center;">
                        <i class="fas fa-paper-plane" style="color:white;"></i>
                    </button>
                </div>

                <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
                    <button onclick="sendLiveChatQuick('Cara memesan produk?')" style="background:rgba(205,180,219,0.2);border:1px solid rgba(205,180,219,0.4);border-radius:20px;padding:6px 14px;font-size:12px;cursor:pointer;color:#6b7280;">Cara memesan?</button>
                    <button onclick="sendLiveChatQuick('Status pengiriman saya')" style="background:rgba(205,180,219,0.2);border:1px solid rgba(205,180,219,0.4);border-radius:20px;padding:6px 14px;font-size:12px;cursor:pointer;color:#6b7280;">Cek pengiriman</button>
                    <button onclick="sendLiveChatQuick('Promo hari ini apa?')" style="background:rgba(205,180,219,0.2);border:1px solid rgba(205,180,219,0.4);border-radius:20px;padding:6px 14px;font-size:12px;cursor:pointer;color:#6b7280;">Promo hari ini</button>
                </div>
            </div>
        </div>`;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('modal-show'), 10);
    document.body.style.overflow = 'hidden';
}

const liveChatReplies = {
    'cara memesan': 'Untuk memesan, pilih produk → klik "Tambah ke Keranjang" → klik "Checkout Sekarang" → isi data pengiriman dan pilih pembayaran. Mudah kan? 😊',
    'pengiriman': 'Pengiriman reguler 2-3 hari kerja. Anda bisa lacak pesanan di menu Pengiriman dengan memasukkan nomor resi. 🚚',
    'promo': 'Promo hari ini: Diskon 20% untuk pembelian pertama! Gunakan kode PANGANKU20. Cek juga bagian Promo di website kami. 🎉',
    'refund': 'Untuk refund, hubungi kami dalam 24 jam setelah produk diterima. Kami akan proses dalam 1-3 hari kerja. 💰',
    'pembayaran': 'Kami menerima Transfer Bank, GoPay, OVO, Dana, COD, dan Kartu Kredit/Debit. 💳',
    'default': 'Terima kasih sudah menghubungi kami! Tim support kami akan segera membalas. Untuk respons lebih cepat, hubungi +62 812-3456-7890. 😊'
};

function sendLiveChat() {
    const input = document.getElementById('chat-input-live');
    const msg = input.value.trim();
    if (!msg) return;
    appendChatMessage(msg, true);
    input.value = '';
    setTimeout(() => {
        const lower = msg.toLowerCase();
        let reply = liveChatReplies.default;
        for (const key of Object.keys(liveChatReplies)) {
            if (lower.includes(key)) { reply = liveChatReplies[key]; break; }
        }
        appendChatMessage(reply, false);
    }, 800);
}

function sendLiveChatQuick(msg) {
    const input = document.getElementById('chat-input-live');
    input.value = msg;
    sendLiveChat();
}

function appendChatMessage(text, isUser) {
    const box = document.getElementById('chat-messages');
    if (!box) return;
    const div = document.createElement('div');
    div.style.cssText = `display:flex;gap:10px;align-items:flex-start;${isUser ? 'flex-direction:row-reverse;' : ''}`;
    div.innerHTML = `
        <div style="width:36px;height:36px;background:${isUser ? 'linear-gradient(135deg,#FFC8DD,#FFAFCC)' : 'linear-gradient(135deg,#CDB4DB,#A2D2FF)'};border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-${isUser ? 'user' : 'robot'}" style="color:white;font-size:14px;"></i>
        </div>
        <div style="background:${isUser ? 'linear-gradient(135deg,#FFC8DD,#FFAFCC)' : 'white'};border-radius:${isUser ? '12px 12px 0 12px' : '12px 12px 12px 0'};padding:12px 16px;max-width:80%;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
            <p style="color:#374151;font-size:14px;margin:0;">${text}</p>
        </div>`;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function closeBantuanModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('modal-show');
        setTimeout(() => { modal.remove(); document.body.style.overflow = ''; }, 300);
    }
}

window.toggleFAQ = toggleFAQ;
window.sendLiveChat = sendLiveChat;
window.sendLiveChatQuick = sendLiveChatQuick;
window.closeBantuanModal = closeBantuanModal;

console.log('✓ Bantuan (FAQ & Live Chat) initialized');

// ===== ULASAN PELANGGAN =====
const ulasanData = [
    { nama: 'Sari Dewi', avatar: 'https://i.pravatar.cc/100?img=47', rating: 5, produk: 'Bayam Segar Organik', teks: 'Bayamnya segar banget! Baru sampai langsung masak, rasanya enak dan tidak layu. Pengiriman juga cepat, besok pagi sudah sampai. Pasti order lagi! 🥬', tanggal: '28 Mar 2026', verified: true },
    { nama: 'Budi Santoso', avatar: 'https://i.pravatar.cc/100?img=12', rating: 5, produk: 'Daging Sapi Wagyu', teks: 'Kualitas wagyu-nya luar biasa! Marbling-nya bagus, pas dimasak empuk dan juicy. Harga memang agak mahal tapi worth it banget. Recommended!', tanggal: '27 Mar 2026', verified: true },
    { nama: 'Rina Kusuma', avatar: 'https://i.pravatar.cc/100?img=32', rating: 5, produk: 'Strawberry Organik', teks: 'Strawberry-nya manis dan segar, tidak asam sama sekali. Ukurannya besar-besar dan cantik. Anak-anak suka banget! Sudah langganan di sini 😍', tanggal: '26 Mar 2026', verified: true },
    { nama: 'Ahmad Fauzi', avatar: 'https://i.pravatar.cc/100?img=8', rating: 4, produk: 'Ikan Salmon Segar', teks: 'Salmon-nya segar, tidak bau amis. Warnanya merah cerah tanda masih fresh. Cocok untuk sashimi dan sushi. Packaging juga rapi pakai ice pack.', tanggal: '25 Mar 2026', verified: true },
    { nama: 'Maya Putri', avatar: 'https://i.pravatar.cc/100?img=56', rating: 5, produk: 'Croissant Butter', teks: 'Croissant-nya renyah di luar, lembut di dalam. Aroma butternya harum banget! Enak dimakan pagi hari sambil ngopi. Selalu beli tiap minggu 🥐', tanggal: '24 Mar 2026', verified: true },
    { nama: 'Dian Rahayu', avatar: 'https://i.pravatar.cc/100?img=44', rating: 5, produk: 'Alpukat Mentega', teks: 'Alpukatnya matang sempurna, creamy dan tidak berserat. Pas banget untuk jus atau dimakan langsung. Harga juga terjangkau untuk kualitas sebagus ini!', tanggal: '23 Mar 2026', verified: true },
    { nama: 'Hendra Wijaya', avatar: 'https://i.pravatar.cc/100?img=15', rating: 5, produk: 'Telur Ayam Kampung', teks: 'Telur kampungnya fresh banget, kuning telurnya oranye pekat tanda bergizi tinggi. Beda jauh sama telur biasa. Cocok untuk MPASI bayi saya 🥚', tanggal: '22 Mar 2026', verified: true },
    { nama: 'Fitri Handayani', avatar: 'https://i.pravatar.cc/100?img=63', rating: 4, produk: 'Keju Mozzarella', teks: 'Mozzarella-nya meleleh sempurna waktu dipanggang untuk pizza. Teksturnya lembut dan rasanya gurih. Packaging vacuum jadi tetap fresh sampai tujuan.', tanggal: '21 Mar 2026', verified: true },
    { nama: 'Rizky Pratama', avatar: 'https://i.pravatar.cc/100?img=3', rating: 5, produk: 'Mangga Harum Manis', teks: 'Mangganya harum dan manis banget! Tidak ada yang busuk satu pun dari 1 kg yang saya beli. Dipilih dengan teliti, terima kasih PanganKu! 🥭', tanggal: '20 Mar 2026', verified: true },
    { nama: 'Lestari Ningrum', avatar: 'https://i.pravatar.cc/100?img=49', rating: 5, produk: 'Kue Tiramisu', teks: 'Tiramisunya enak banget, persis seperti di kafe mahal! Rasa kopi dan mascarpone-nya balance. Jadi hadiah ulang tahun suami, dia suka banget 🎂', tanggal: '19 Mar 2026', verified: true },
    { nama: 'Agus Setiawan', avatar: 'https://i.pravatar.cc/100?img=18', rating: 5, produk: 'Udang Jumbo', teks: 'Udangnya besar-besar dan segar! Tidak ada bau amis sama sekali. Langsung dimasak udang saus tiram, hasilnya enak banget. Pasti repeat order! 🦐', tanggal: '18 Mar 2026', verified: true },
    { nama: 'Novia Sari', avatar: 'https://i.pravatar.cc/100?img=38', rating: 5, produk: 'Brokoli Premium', teks: 'Brokoli hijau segar, tidak ada yang kuning. Langsung bisa dimasak tanpa perlu sortir dulu. Pengiriman cepat dan packaging aman. Sangat puas! 🥦', tanggal: '17 Mar 2026', verified: true },
];

let ulasanTampil = 6;

function renderUlasan() {
    const grid = document.getElementById('ulasan-grid');
    if (!grid) return;

    const colors = ['#CDB4DB','#FFC8DD','#FFAFCC','#BDE0FE','#A2D2FF','#c7d2fe','#fde68a','#bbf7d0'];
    const shown = ulasanData.slice(0, ulasanTampil);

    grid.innerHTML = shown.map(u => {
        const stars = '<i class="fas fa-star"></i>'.repeat(u.rating) + '<i class="far fa-star"></i>'.repeat(5 - u.rating);
        const avatarEl = u.avatar
            ? `<img src="${u.avatar}" alt="${u.nama}" class="ulasan-avatar" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
               <div class="ulasan-avatar-placeholder" style="background:${colors[Math.floor(Math.random()*colors.length)]};display:none;">${u.nama[0]}</div>`
            : `<div class="ulasan-avatar-placeholder" style="background:${colors[Math.floor(Math.random()*colors.length)]};">${u.nama[0]}</div>`;

        return `
        <div class="ulasan-card">
            <div class="ulasan-header">
                ${avatarEl}
                <div>
                    <div class="ulasan-name">${u.nama}</div>
                    <div class="ulasan-date">${u.tanggal}</div>
                </div>
            </div>
            <div class="ulasan-stars">${stars}</div>
            <div class="ulasan-produk">📦 ${u.produk}</div>
            <p class="ulasan-text">${u.teks}</p>
            ${u.verified ? '<div class="ulasan-verified"><i class="fas fa-check-circle"></i> Pembelian Terverifikasi</div>' : ''}
        </div>`;
    }).join('');

    // Tombol lihat lebih banyak
    const existing = document.getElementById('btn-more-ulasan');
    if (existing) existing.remove();
    if (ulasanTampil < ulasanData.length) {
        const btn = document.createElement('div');
        btn.id = 'btn-more-ulasan';
        btn.style.cssText = 'text-align:center;margin-top:24px;';
        btn.innerHTML = `<button onclick="lihatLebihBanyak()" style="background:transparent;border:2px solid rgba(205,180,219,0.5);color:#7c3aed;padding:10px 28px;border-radius:50px;font-weight:600;cursor:pointer;transition:all 0.3s;" onmouseover="this.style.background='rgba(205,180,219,0.15)'" onmouseout="this.style.background='transparent'">
            <i class="fas fa-chevron-down mr-2"></i>Lihat ${ulasanData.length - ulasanTampil} Ulasan Lainnya
        </button>`;
        grid.after(btn);
    }
}

function lihatLebihBanyak() {
    ulasanTampil = ulasanData.length;
    renderUlasan();
}

function openTulisUlasan() {
    const existing = document.getElementById('tulis-ulasan-modal');
    if (existing) existing.remove();

    let selectedRating = 5;

    const modal = document.createElement('div');
    modal.id = 'tulis-ulasan-modal';
    modal.className = 'product-modal-enhanced';
    modal.style.zIndex = '10000';
    modal.innerHTML = `
        <div class="modal-backdrop-enhanced" onclick="closeTulisUlasan()"></div>
        <div class="modal-content-enhanced" style="max-width:520px;">
            <button class="modal-close-btn-enhanced" onclick="closeTulisUlasan()"><i class="fas fa-times"></i></button>
            <div style="padding:32px;">
                <h2 style="font-size:24px;font-weight:700;margin-bottom:6px;">
                    <i class="fas fa-pen" style="color:#a78bfa;margin-right:10px;"></i>Tulis Ulasan
                </h2>
                <p style="color:#6b7280;margin-bottom:24px;">Bagikan pengalaman belanja Anda</p>

                <div style="display:flex;flex-direction:column;gap:16px;">
                    <div>
                        <label style="font-weight:600;color:#374151;font-size:14px;display:block;margin-bottom:6px;">Nama Anda</label>
                        <input id="ulasan-nama" type="text" placeholder="Masukkan nama Anda" class="ulasan-form-input">
                    </div>
                    <div>
                        <label style="font-weight:600;color:#374151;font-size:14px;display:block;margin-bottom:6px;">Produk yang Dibeli</label>
                        <input id="ulasan-produk-input" type="text" placeholder="Nama produk" class="ulasan-form-input">
                    </div>
                    <div>
                        <label style="font-weight:600;color:#374151;font-size:14px;display:block;margin-bottom:6px;">Rating</label>
                        <div class="star-selector" id="star-selector">
                            ${[1,2,3,4,5].map(n => `<i class="fas fa-star active" data-val="${n}" onclick="setRating(${n})"></i>`).join('')}
                        </div>
                    </div>
                    <div>
                        <label style="font-weight:600;color:#374151;font-size:14px;display:block;margin-bottom:6px;">Ulasan</label>
                        <textarea id="ulasan-teks" rows="4" placeholder="Ceritakan pengalaman Anda..." class="ulasan-form-input" style="resize:vertical;"></textarea>
                    </div>
                    <button onclick="submitUlasan()" style="background:linear-gradient(135deg,#CDB4DB,#A2D2FF);color:white;border:none;padding:14px;border-radius:12px;font-size:16px;font-weight:700;cursor:pointer;width:100%;transition:all 0.3s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
                        <i class="fas fa-paper-plane mr-2"></i>Kirim Ulasan
                    </button>
                </div>
            </div>
        </div>`;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('modal-show'), 10);
    document.body.style.overflow = 'hidden';
}

function setRating(val) {
    document.querySelectorAll('#star-selector i').forEach((s, i) => {
        s.classList.toggle('active', i < val);
        s.style.color = i < val ? '#fbbf24' : '#d1d5db';
    });
    document.getElementById('tulis-ulasan-modal')._rating = val;
}

function submitUlasan() {
    const nama = document.getElementById('ulasan-nama').value.trim();
    const produk = document.getElementById('ulasan-produk-input').value.trim();
    const teks = document.getElementById('ulasan-teks').value.trim();
    const modal = document.getElementById('tulis-ulasan-modal');
    const rating = modal._rating || 5;

    if (!nama || !produk || !teks) {
        showNotification('Lengkapi semua field terlebih dahulu!');
        return;
    }

    const today = new Date();
    const tanggal = today.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

    ulasanData.unshift({ nama, avatar: null, rating, produk, teks, tanggal, verified: false });
    ulasanTampil = Math.min(ulasanTampil + 1, ulasanData.length);

    closeTulisUlasan();
    renderUlasan();
    showNotification(`Terima kasih ${nama}! Ulasan Anda berhasil ditambahkan 🌟`);

    // Scroll ke section ulasan
    setTimeout(() => {
        document.getElementById('ulasan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
}

function closeTulisUlasan() {
    const modal = document.getElementById('tulis-ulasan-modal');
    if (modal) {
        modal.classList.remove('modal-show');
        setTimeout(() => { modal.remove(); document.body.style.overflow = ''; }, 300);
    }
}

window.openTulisUlasan = openTulisUlasan;
window.setRating = setRating;
window.submitUlasan = submitUlasan;
window.closeTulisUlasan = closeTulisUlasan;
window.lihatLebihBanyak = lihatLebihBanyak;

// Render saat halaman load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderUlasan);
} else {
    renderUlasan();
}

console.log('✓ Ulasan pelanggan initialized');

// ===== LOGIN OVERLAY =====
(function() {
    // Cek apakah sudah login sebelumnya
    const sudahLogin = sessionStorage.getItem('panganku_login');
    if (sudahLogin) {
        const overlay = document.getElementById('login-overlay');
        if (overlay) overlay.style.display = 'none';
    }
})();

function switchTab(tab) {
    const formLogin = document.getElementById('form-login');
    const formDaftar = document.getElementById('form-daftar');
    const tabLogin = document.getElementById('tab-login');
    const tabDaftar = document.getElementById('tab-daftar');
    if (tab === 'login') {
        formLogin.style.display = 'flex';
        formDaftar.style.display = 'none';
        tabLogin.style.background = 'white';
        tabLogin.style.color = '#7c3aed';
        tabLogin.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
        tabDaftar.style.background = 'transparent';
        tabDaftar.style.color = '#9ca3af';
        tabDaftar.style.boxShadow = 'none';
    } else {
        formLogin.style.display = 'none';
        formDaftar.style.display = 'flex';
        tabDaftar.style.background = 'white';
        tabDaftar.style.color = '#7c3aed';
        tabDaftar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
        tabLogin.style.background = 'transparent';
        tabLogin.style.color = '#9ca3af';
        tabLogin.style.boxShadow = 'none';
    }
}

function togglePassOv(id) {
    const input = document.getElementById(id);
    const icon = document.getElementById('eye-' + id);
    if (!input || !icon) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function doLogin(e) {
    e.preventDefault();
    const email = document.getElementById('ov-email').value.trim();
    const pass = document.getElementById('ov-pass').value;
    const btn = document.getElementById('btn-login-ov');

    if (!email || !pass) return;

    // Loading state
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Memproses...';
    btn.disabled = true;

    setTimeout(() => {
        // Simpan sesi
        sessionStorage.setItem('panganku_login', email);
        sessionStorage.setItem('panganku_user', email.split('@')[0]);

        btn.innerHTML = '<i class="fas fa-check mr-2"></i>Berhasil!';
        btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';

        setTimeout(() => {
            tutupLoginOverlay(email.split('@')[0]);
        }, 700);
    }, 1200);
}

function doDaftar(e) {
    e.preventDefault();
    const nama = document.getElementById('ov-nama').value.trim();
    const email = document.getElementById('ov-email-daftar').value.trim();
    const pass = document.getElementById('ov-pass-daftar').value;

    if (pass.length < 6) {
        alert('Password minimal 6 karakter!');
        return;
    }

    sessionStorage.setItem('panganku_login', email);
    sessionStorage.setItem('panganku_user', nama);

    setTimeout(() => tutupLoginOverlay(nama), 800);
}

function loginSosial(provider) {
    sessionStorage.setItem('panganku_login', provider + '_user');
    sessionStorage.setItem('panganku_user', 'Pengguna ' + provider);
    tutupLoginOverlay('Pengguna ' + provider);
}

function masukSebagaiTamu() {
    sessionStorage.setItem('panganku_login', 'tamu');
    sessionStorage.setItem('panganku_user', 'Tamu');
    tutupLoginOverlay('Tamu');
}

function tutupLoginOverlay(nama) {
    const overlay = document.getElementById('login-overlay');
    if (!overlay) return;
    overlay.style.transition = 'opacity 0.5s ease';
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.style.display = 'none';
        // Update ikon user di navbar jika ada
        const userBtns = document.querySelectorAll('.icon-btn-dreamy');
        userBtns.forEach(btn => {
            if (btn.querySelector('.fa-user')) {
                btn.setAttribute('title', 'Halo, ' + nama + '!');
            }
        });
        if (typeof showNotification === 'function') {
            showNotification('Selamat datang, ' + nama + '! 🎉');
        }
    }, 500);
}

window.switchTab = switchTab;
window.togglePassOv = togglePassOv;
window.doLogin = doLogin;
window.doDaftar = doDaftar;
window.loginSosial = loginSosial;
window.masukSebagaiTamu = masukSebagaiTamu;

console.log('✓ Login overlay initialized');

// ===== IMAGE ERROR FALLBACK =====
// Jika gambar gagal load, ganti dengan placeholder berwarna sesuai kategori
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        const card = e.target.closest('[data-product-name], .product-card-enhanced, .category-product-card');
        const name = e.target.alt || '';
        
        // Warna fallback berdasarkan nama/kategori
        let color = '#CDB4DB';
        let emoji = '🛒';
        if (/ayam|sapi|ikan|udang|daging|cumi|kepiting|lobster|kerang|tiram|sosis/i.test(name)) { color = '#FFC8DD'; emoji = '🥩'; }
        else if (/apel|jeruk|pisang|mangga|anggur|strawberry|kiwi|nanas|pepaya|semangka|melon|alpukat|jambu|rambutan|durian|salak|markisa|blueberry|cherry|plum|buah/i.test(name)) { color = '#BDE0FE'; emoji = '🍎'; }
        else if (/bayam|kangkung|brokoli|wortel|selada|tomat|kubis|paprika|timun|jagung|kacang|terong|cabai|bawang|jahe|kunyit|lengkuas|seledri|peterseli|kemangi|mint|rosemary|thyme/i.test(name)) { color = '#A2D2FF'; emoji = '🥬'; }
        else if (/roti|croissant|donat|brownies|bagel|muffin|tart|baguette|brioche|tiramisu|cheesecake|velvet|pretzel|eclair|cake/i.test(name)) { color = '#FFAFCC'; emoji = '🍞'; }
        else if (/telur/i.test(name)) { color = '#fde68a'; emoji = '🥚'; }
        else if (/susu|keju|yogurt|mentega|krim/i.test(name)) { color = '#d1fae5'; emoji = '🧀'; }

        e.target.style.display = 'none';
        const placeholder = document.createElement('div');
        placeholder.style.cssText = `width:100%;height:100%;background:${color};display:flex;align-items:center;justify-content:center;font-size:60px;border-radius:inherit;`;
        placeholder.textContent = emoji;
        e.target.parentNode.insertBefore(placeholder, e.target);
    }
}, true);

console.log('✓ Image fallback initialized');
