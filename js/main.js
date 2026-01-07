/**
 * Hillion Footwear Catalog Website
 * Main JavaScript File
 */

// ===================================
// Product Data
// ===================================
const products = [
    // Sneakers Category
    {
        id: 1,
        name: "Hillion Classic Runner",
        category: "sneakers",
        description: "Our signature sneaker with a perfect blend of style and comfort. The classic design that never goes out of style.",
        variant: "US 7-13 / EU 40-47",
        tags: ["classic", "comfortable", "everyday"],
        badge: "popular",
        dateAdded: "2024-01-15",
        popularity: 95,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Hillion Street Style",
        category: "sneakers",
        description: "A trendy streetwear sneaker with bold colors and modern design. Perfect for making a statement.",
        variant: "US 6-12 / EU 39-46",
        tags: ["streetwear", "trendy", "bold"],
        badge: "new",
        dateAdded: "2024-06-01",
        popularity: 88,
        image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Hillion Retro Wave",
        category: "sneakers",
        description: "Vintage-inspired sneakers with modern comfort technology. A nostalgic look with contemporary feel.",
        variant: "US 7-12 / EU 40-46",
        tags: ["retro", "vintage", "comfortable"],
        badge: null,
        dateAdded: "2024-02-20",
        popularity: 82,
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Hillion Urban Edge",
        category: "sneakers",
        description: "Sleek urban sneakers designed for city life. Lightweight and stylish for all-day wear.",
        variant: "US 6-13 / EU 39-47",
        tags: ["urban", "lightweight", "stylish"],
        badge: null,
        dateAdded: "2024-03-10",
        popularity: 75,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Hillion Air Max",
        category: "sneakers",
        description: "Premium cushioned sneakers with air-sole technology. Maximum comfort for maximum style.",
        variant: "US 7-13 / EU 40-47",
        tags: ["cushioned", "premium", "air-sole"],
        badge: "new",
        dateAdded: "2024-07-15",
        popularity: 90,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop"
    },
    
    // Boots Category
    {
        id: 6,
        name: "Hillion Leather Boot",
        category: "boots",
        description: "Premium leather boots crafted for durability and style. Perfect for any occasion.",
        variant: "US 7-12 / EU 40-46",
        tags: ["leather", "durable", "premium"],
        badge: "popular",
        dateAdded: "2024-01-20",
        popularity: 92,
        image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Hillion Chelsea Boot",
        category: "boots",
        description: "Classic Chelsea boots with elastic side panels. Timeless elegance meets modern comfort.",
        variant: "US 6-12 / EU 39-46",
        tags: ["chelsea", "elegant", "classic"],
        badge: null,
        dateAdded: "2024-02-15",
        popularity: 85,
        image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Hillion Work Boot",
        category: "boots",
        description: "Heavy-duty work boots built for tough conditions. Safety and comfort combined.",
        variant: "US 7-13 / EU 40-47",
        tags: ["work", "heavy-duty", "safety"],
        badge: null,
        dateAdded: "2024-03-01",
        popularity: 88,
        image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=400&h=300&fit=crop"
    },
    {
        id: 9,
        name: "Hillion Hiking Boot",
        category: "boots",
        description: "Adventure-ready hiking boots with superior grip and ankle support. Conquer any trail.",
        variant: "US 7-12 / EU 40-46",
        tags: ["hiking", "outdoor", "grip"],
        badge: "new",
        dateAdded: "2024-08-01",
        popularity: 80,
        image: "https://images.unsplash.com/photo-1606890658317-7d14490b76fd?w=400&h=300&fit=crop"
    },
    {
        id: 10,
        name: "Hillion Desert Boot",
        category: "boots",
        description: "Lightweight desert boots perfect for casual and semi-formal occasions.",
        variant: "US 6-12 / EU 39-46",
        tags: ["desert", "casual", "lightweight"],
        badge: null,
        dateAdded: "2024-04-10",
        popularity: 78,
        image: "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=400&h=300&fit=crop"
    },
    
    // Sandals Category
    {
        id: 11,
        name: "Hillion Beach Slide",
        category: "sandals",
        description: "Comfortable beach slides perfect for poolside relaxation. Easy slip-on design.",
        variant: "US 6-12 / EU 39-46",
        tags: ["beach", "slides", "comfortable"],
        badge: "popular",
        dateAdded: "2024-01-10",
        popularity: 94,
        image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop"
    },
    {
        id: 12,
        name: "Hillion Sport Sandal",
        category: "sandals",
        description: "Athletic sandals with adjustable straps. Perfect for outdoor adventures.",
        variant: "US 7-12 / EU 40-46",
        tags: ["sport", "adjustable", "outdoor"],
        badge: "new",
        dateAdded: "2024-05-20",
        popularity: 86,
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=400&h=300&fit=crop"
    },
    {
        id: 13,
        name: "Hillion Leather Sandal",
        category: "sandals",
        description: "Premium leather sandals for a sophisticated summer look. Comfort meets elegance.",
        variant: "US 6-11 / EU 39-45",
        tags: ["leather", "elegant", "summer"],
        badge: null,
        dateAdded: "2024-04-01",
        popularity: 79,
        image: "https://images.unsplash.com/photo-1582897085656-c636d006a246?w=400&h=300&fit=crop"
    },
    
    // Formal Category
    {
        id: 14,
        name: "Hillion Oxford Classic",
        category: "formal",
        description: "Classic Oxford shoes crafted from premium leather. The epitome of formal elegance.",
        variant: "US 7-12 / EU 40-46",
        tags: ["oxford", "leather", "elegant"],
        badge: null,
        dateAdded: "2024-02-01",
        popularity: 87,
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400&h=300&fit=crop"
    },
    {
        id: 15,
        name: "Hillion Derby Shoe",
        category: "formal",
        description: "Versatile Derby shoes suitable for business and formal events. Timeless sophistication.",
        variant: "US 7-12 / EU 40-46",
        tags: ["derby", "business", "versatile"],
        badge: "popular",
        dateAdded: "2024-01-25",
        popularity: 91,
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400&h=300&fit=crop"
    },
    {
        id: 16,
        name: "Hillion Loafer Premium",
        category: "formal",
        description: "Luxurious penny loafers for the modern gentleman. Slip-on convenience with formal appeal.",
        variant: "US 6-12 / EU 39-46",
        tags: ["loafer", "luxury", "slip-on"],
        badge: "new",
        dateAdded: "2024-06-15",
        popularity: 84,
        image: "https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=400&h=300&fit=crop"
    },
    
    // Athletic Category
    {
        id: 17,
        name: "Hillion Running Pro",
        category: "athletic",
        description: "High-performance running shoes with advanced cushioning technology. Built for speed.",
        variant: "US 6-13 / EU 39-47",
        tags: ["running", "performance", "cushioned"],
        badge: null,
        dateAdded: "2024-01-01",
        popularity: 93,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=300&fit=crop"
    },
    {
        id: 18,
        name: "Hillion Training X",
        category: "athletic",
        description: "Cross-training shoes designed for gym workouts. Stability and flexibility combined.",
        variant: "US 7-12 / EU 40-46",
        tags: ["training", "gym", "stable"],
        badge: null,
        dateAdded: "2024-01-01",
        popularity: 89,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=300&fit=crop"
    },
    
    // Casual Category
    {
        id: 19,
        name: "Hillion Canvas Slip-On",
        category: "casual",
        description: "Relaxed canvas slip-ons perfect for everyday casual wear. Effortless style.",
        variant: "US 6-12 / EU 39-46",
        tags: ["canvas", "slip-on", "relaxed"],
        badge: "new",
        dateAdded: "2024-07-01",
        popularity: 83,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=300&fit=crop"
    },
    {
        id: 20,
        name: "Hillion Boat Shoe",
        category: "casual",
        description: "Classic boat shoes with non-slip soles. Perfect for weekend adventures.",
        variant: "US 7-12 / EU 40-46",
        tags: ["boat", "classic", "non-slip"],
        badge: null,
        dateAdded: "2024-05-10",
        popularity: 76,
        image: "https://images.unsplash.com/photo-1613987876445-fcb353cd8e27?w=400&h=300&fit=crop"
    }
];

// ===================================
// DOM Elements
// ===================================
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');
const categoryCards = document.querySelectorAll('.category-card');
const categoryTabs = document.getElementById('categoryTabs');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const productsGrid = document.getElementById('productsGrid');
const noResults = document.getElementById('noResults');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const contactForm = document.getElementById('contactForm');
const toastContainer = document.getElementById('toastContainer');

// ===================================
// State
// ===================================
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'default';

// ===================================
// Initialize
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initSmoothScroll();
    initCategoryCards();
    initFilters();
    initModal();
    initContactForm();
    initRevealAnimations();
    renderProducts();
});

// ===================================
// Navbar Functions
// ===================================
function initNavbar() {
    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Mobile hamburger menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking a link
    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinkItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===================================
// Smooth Scroll
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// Category Cards
// ===================================
function initCategoryCards() {
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            
            // Update active state
            categoryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            // Update filter
            currentCategory = category;
            
            // Update tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.filter === category) {
                    btn.classList.add('active');
                }
            });
            
            // Scroll to products section
            const productsSection = document.getElementById('products');
            const headerOffset = 80;
            const elementPosition = productsSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Render filtered products
            renderProducts();
        });
    });
}

// ===================================
// Filters
// ===================================
function initFilters() {
    // Category tabs
    categoryTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.dataset.filter;
            
            // Update category cards
            categoryCards.forEach(card => {
                card.classList.remove('active');
                if (card.dataset.category === currentCategory) {
                    card.classList.add('active');
                }
            });
            
            renderProducts();
        }
    });
    
    // Search input
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase().trim();
        renderProducts();
    });
    
    // Sort select
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });
}

// ===================================
// Render Products
// ===================================
function renderProducts() {
    let filteredProducts = [...products];
    
    // Filter by category
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }
    
    // Filter by search
    if (currentSearch) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(currentSearch) ||
            p.description.toLowerCase().includes(currentSearch) ||
            p.tags.some(tag => tag.toLowerCase().includes(currentSearch))
        );
    }
    
    // Sort products
    switch (currentSort) {
        case 'name-asc':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'newest':
            filteredProducts.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            break;
        case 'popular':
            filteredProducts.sort((a, b) => b.popularity - a.popularity);
            break;
    }
    
    // Show/hide no results message
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '';
        noResults.classList.add('show');
    } else {
        noResults.classList.remove('show');
        productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
        
        // Add click listeners to product buttons
        document.querySelectorAll('.product-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = parseInt(btn.dataset.id);
                openProductModal(productId);
            });
        });
        
        // Trigger reveal animation for new cards
        setTimeout(() => {
            document.querySelectorAll('.product-card').forEach(card => {
                card.classList.add('revealed');
            });
        }, 100);
    }
}

function createProductCard(product) {
    const badgeHTML = product.badge 
        ? `<span class="product-badge ${product.badge}">${product.badge}</span>` 
        : '';
    
    const imageHTML = product.image 
        ? `<img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">`
        : `<div class="product-image-placeholder">${product.name.split(' ').slice(-1)[0]}</div>`;
    
    return `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                ${imageHTML}
                ${badgeHTML}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <button class="product-btn" data-id="${product.id}">View Details</button>
            </div>
        </div>
    `;
}

// ===================================
// Modal Functions
// ===================================
function initModal() {
    // Close modal on overlay click
    productModal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    
    // Close modal on close button click
    modalClose.addEventListener('click', closeModal);
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && productModal.classList.contains('active')) {
            closeModal();
        }
    });
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
        // Get gradient based on category
        const gradients = {
            'sneakers': 'linear-gradient(135deg, #0B1220 0%, #2EE6D6 100%)',
            'boots': 'linear-gradient(135deg, #8B4513 0%, #2EE6D6 100%)',
            'sandals': 'linear-gradient(135deg, #FF7A18 0%, #FFD700 100%)',
            'formal': 'linear-gradient(135deg, #0B1220 0%, #1a3a4a 100%)',
            'athletic': 'linear-gradient(135deg, #FF7A18 0%, #32CD32 100%)',
            'casual': 'linear-gradient(135deg, #87CEEB 0%, #0B1220 100%)'
        };
    
    // Populate modal content
    const modalImage = document.getElementById('modalImage');
    modalImage.style.background = gradients[product.category] || gradients['soda'];
    modalImage.textContent = product.name.split(' ').slice(-1)[0];
    
    const modalBadge = document.getElementById('modalBadge');
    if (product.badge) {
        modalBadge.textContent = product.badge;
        modalBadge.className = `modal-badge ${product.badge}`;
        modalBadge.style.display = 'inline-block';
    } else {
        modalBadge.style.display = 'none';
    }
    
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalVariant').textContent = product.variant;
    
    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = product.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    // Update WhatsApp link
    const whatsappLink = document.getElementById('modalWhatsApp');
    const message = encodeURIComponent(`Hi! I'm interested in ${product.name}. Can you provide more information?`);
    whatsappLink.href = `https://wa.me/15551234567?text=${message}`;
    
    // Show modal
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===================================
// Contact Form
// ===================================
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validate
        let isValid = true;
        
        // Name validation
        if (!name) {
            showError('name', 'Please enter your name');
            isValid = false;
        } else if (name.length < 2) {
            showError('name', 'Name must be at least 2 characters');
            isValid = false;
        } else {
            clearError('name');
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showError('email', 'Please enter your email');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('email', 'Please enter a valid email');
            isValid = false;
        } else {
            clearError('email');
        }
        
        // Message validation
        if (!message) {
            showError('message', 'Please enter your message');
            isValid = false;
        } else if (message.length < 10) {
            showError('message', 'Message must be at least 10 characters');
            isValid = false;
        } else {
            clearError('message');
        }
        
        if (isValid) {
            // Show success toast
            showToast('Message sent successfully! (Demo)', 'success');
            
            // Reset form
            contactForm.reset();
        }
    });
    
    // Clear errors on input
    ['name', 'email', 'message'].forEach(field => {
        document.getElementById(field).addEventListener('input', () => {
            clearError(field);
        });
    });
}

function showError(field, message) {
    const input = document.getElementById(field);
    const errorElement = document.getElementById(`${field}Error`);
    input.classList.add('error');
    errorElement.textContent = message;
}

function clearError(field) {
    const input = document.getElementById(field);
    const errorElement = document.getElementById(`${field}Error`);
    input.classList.remove('error');
    errorElement.textContent = '';
}

// ===================================
// Toast Notifications
// ===================================
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20">
            ${type === 'success' 
                ? '<polyline points="20 6 9 17 4 12"/>' 
                : '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'}
        </svg>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 4000);
}

// ===================================
// Reveal Animations (Intersection Observer)
// ===================================
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// ===================================
// Footer Category Links
// ===================================
document.querySelectorAll('.footer-categories a').forEach(link => {
    link.addEventListener('click', (e) => {
        const category = link.dataset.category;
        if (category) {
            currentCategory = category;
            
            // Update tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.filter === category) {
                    btn.classList.add('active');
                }
            });
            
            // Update category cards
            categoryCards.forEach(card => {
                card.classList.remove('active');
                if (card.dataset.category === category) {
                    card.classList.add('active');
                }
            });
            
            renderProducts();
        }
    });
});
