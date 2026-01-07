/**
 * Hillion Cool Drinks Catalog Website
 * Main JavaScript File
 */

// ===================================
// Product Data
// ===================================
const products = [
    // Soda Category
    {
        id: 1,
        name: "Hillion Classic Cola",
        category: "soda",
        description: "Our signature cola with a perfect blend of sweetness and fizz. The classic taste that never gets old.",
        variant: "250ml / 500ml / 1L / 2L",
        tags: ["classic", "fizzy", "refreshing"],
        badge: "popular",
        dateAdded: "2024-01-15",
        popularity: 95,
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Hillion Orange Fizz",
        category: "soda",
        description: "Refreshing orange soda with real citrus flavor. Bursting with tangy goodness.",
        variant: "250ml / 500ml / 1L",
        tags: ["orange", "citrus", "fizzy"],
        badge: "new",
        dateAdded: "2024-06-01",
        popularity: 88,
        image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Hillion Lemon Lime",
        category: "soda",
        description: "Crisp and refreshing lemon-lime soda. Perfect for any occasion.",
        variant: "250ml / 500ml / 1L",
        tags: ["lemon", "lime", "crisp"],
        badge: null,
        dateAdded: "2024-02-20",
        popularity: 82,
        image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Hillion Grape Burst",
        category: "soda",
        description: "Sweet grape soda with an explosion of fruity flavor. A fan favorite.",
        variant: "250ml / 500ml / 1L",
        tags: ["grape", "sweet", "fruity"],
        badge: null,
        dateAdded: "2024-03-10",
        popularity: 75,
        image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&h=300&fit=crop"
    },
    
    // Juices Category
    {
        id: 5,
        name: "Hillion Fresh Orange",
        category: "juices",
        description: "100% pure orange juice squeezed from fresh oranges. Natural vitamin C boost.",
        variant: "200ml / 500ml / 1L",
        tags: ["orange", "fresh", "vitamin-c"],
        badge: "popular",
        dateAdded: "2024-01-20",
        popularity: 92,
        image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Hillion Apple Delight",
        category: "juices",
        description: "Crisp apple juice made from handpicked apples. Naturally sweet and refreshing.",
        variant: "200ml / 500ml / 1L",
        tags: ["apple", "natural", "sweet"],
        badge: null,
        dateAdded: "2024-02-15",
        popularity: 85,
        image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=400&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Hillion Mixed Fruit",
        category: "juices",
        description: "A delicious blend of tropical fruits. Exotic taste in every sip.",
        variant: "200ml / 500ml / 1L",
        tags: ["mixed", "tropical", "exotic"],
        badge: "new",
        dateAdded: "2024-05-01",
        popularity: 88,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Hillion Mango Magic",
        category: "juices",
        description: "Rich and creamy mango juice. The king of fruits in a bottle.",
        variant: "200ml / 500ml / 1L",
        tags: ["mango", "creamy", "rich"],
        badge: null,
        dateAdded: "2024-04-10",
        popularity: 90,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop"
    },
    
    // Energy Drinks Category
    {
        id: 9,
        name: "Hillion Power Boost",
        category: "energy",
        description: "High-energy drink to power through your day. Maximum energy, maximum performance.",
        variant: "250ml / 500ml",
        tags: ["energy", "power", "boost"],
        badge: "popular",
        dateAdded: "2024-01-10",
        popularity: 94,
        image: "https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&h=300&fit=crop"
    },
    {
        id: 10,
        name: "Hillion Thunder Strike",
        category: "energy",
        description: "Intense energy drink for extreme performance. Unleash your potential.",
        variant: "250ml / 500ml",
        tags: ["intense", "extreme", "performance"],
        badge: "new",
        dateAdded: "2024-06-20",
        popularity: 86,
        image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400&h=300&fit=crop"
    },
    {
        id: 11,
        name: "Hillion Electro Rush",
        category: "energy",
        description: "Electrolyte-packed energy drink. Stay charged and hydrated.",
        variant: "250ml / 500ml",
        tags: ["electrolyte", "hydration", "energy"],
        badge: null,
        dateAdded: "2024-03-15",
        popularity: 79,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop"
    },
    
    // Water Category
    {
        id: 12,
        name: "Hillion Pure Spring",
        category: "water",
        description: "Crystal clear spring water from natural sources. Pure hydration.",
        variant: "500ml / 1L / 2L / 5L",
        tags: ["spring", "pure", "natural"],
        badge: "popular",
        dateAdded: "2024-01-01",
        popularity: 96,
        image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop"
    },
    {
        id: 13,
        name: "Hillion Sparkling Water",
        category: "water",
        description: "Refreshing sparkling water with fine bubbles. Zero calories, maximum refreshment.",
        variant: "330ml / 500ml / 1L",
        tags: ["sparkling", "bubbles", "zero-calorie"],
        badge: null,
        dateAdded: "2024-02-01",
        popularity: 87,
        image: "https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400&h=300&fit=crop"
    },
    {
        id: 14,
        name: "Hillion Mineral Plus",
        category: "water",
        description: "Mineral-enriched water for enhanced hydration. Essential minerals in every drop.",
        variant: "500ml / 1L / 2L",
        tags: ["mineral", "enriched", "healthy"],
        badge: "new",
        dateAdded: "2024-07-01",
        popularity: 84,
        image: "https://images.unsplash.com/photo-1560023907-5f339617ea55?w=400&h=300&fit=crop"
    },
    
    // Smoothies Category
    {
        id: 15,
        name: "Hillion Berry Blast",
        category: "smoothies",
        description: "Mixed berry smoothie packed with antioxidants. Deliciously healthy.",
        variant: "300ml / 500ml",
        tags: ["berry", "antioxidant", "healthy"],
        badge: "popular",
        dateAdded: "2024-01-25",
        popularity: 91,
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop"
    },
    {
        id: 16,
        name: "Hillion Tropical Paradise",
        category: "smoothies",
        description: "Tropical fruit smoothie with coconut. A vacation in every sip.",
        variant: "300ml / 500ml",
        tags: ["tropical", "coconut", "exotic"],
        badge: null,
        dateAdded: "2024-04-01",
        popularity: 89,
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop"
    },
    {
        id: 17,
        name: "Hillion Green Detox",
        category: "smoothies",
        description: "Green vegetable smoothie for detox and wellness. Clean and refreshing.",
        variant: "300ml / 500ml",
        tags: ["green", "detox", "wellness"],
        badge: "new",
        dateAdded: "2024-08-01",
        popularity: 80,
        image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop"
    },
    
    // Iced Tea Category
    {
        id: 18,
        name: "Hillion Classic Iced Tea",
        category: "iced-tea",
        description: "Traditional iced tea with a hint of lemon. Cool and refreshing.",
        variant: "330ml / 500ml / 1L",
        tags: ["classic", "lemon", "refreshing"],
        badge: "popular",
        dateAdded: "2024-01-05",
        popularity: 93,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop"
    },
    {
        id: 19,
        name: "Hillion Peach Iced Tea",
        category: "iced-tea",
        description: "Sweet peach-flavored iced tea. Summer in a bottle.",
        variant: "330ml / 500ml / 1L",
        tags: ["peach", "sweet", "summer"],
        badge: null,
        dateAdded: "2024-03-20",
        popularity: 88,
        image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=400&h=300&fit=crop"
    },
    {
        id: 20,
        name: "Hillion Green Tea Ice",
        category: "iced-tea",
        description: "Healthy green tea served cold. Antioxidants meet refreshment.",
        variant: "330ml / 500ml / 1L",
        tags: ["green-tea", "healthy", "antioxidant"],
        badge: "new",
        dateAdded: "2024-06-15",
        popularity: 85,
        image: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=400&h=300&fit=crop"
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
            'soda': 'linear-gradient(135deg, #0B1220 0%, #2EE6D6 100%)',
            'juices': 'linear-gradient(135deg, #FF7A18 0%, #32CD32 100%)',
            'energy': 'linear-gradient(135deg, #FF7A18 0%, #FFD700 100%)',
            'water': 'linear-gradient(135deg, #87CEEB 0%, #0B1220 100%)',
            'smoothies': 'linear-gradient(135deg, #FF69B4 0%, #8B008B 100%)',
            'iced-tea': 'linear-gradient(135deg, #8B4513 0%, #2EE6D6 100%)'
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
