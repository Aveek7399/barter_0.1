// User authentication
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateAuthUI();
    loadFeaturedProducts();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Auth buttons
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (loginBtn) loginBtn.addEventListener('click', openLoginModal);
    if (signupBtn) signupBtn.addEventListener('click', openSignupModal);
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
}

// Update UI based on authentication status
function updateAuthUI() {
    const welcomeMessage = document.getElementById('welcomeMessage');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginReminder = document.getElementById('loginReminder');

    if (currentUser) {
        if (welcomeMessage) welcomeMessage.textContent = `Hey ${currentUser.name}, welcome!`;
        if (loginBtn) loginBtn.style.display = 'none';
        if (signupBtn) signupBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        if (loginReminder) loginReminder.style.display = 'none';
    } else {
        if (welcomeMessage) welcomeMessage.textContent = '';
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (signupBtn) signupBtn.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorElement = document.getElementById('loginError');

    // Validate email format
    if (!isValidEmail(email)) {
        errorElement.textContent = 'Please enter a valid email address';
        return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = { name: user.name, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        closeLoginModal();
        updateAuthUI();
        window.location.reload();
    } else {
        errorElement.textContent = 'Invalid email or password';
    }
}

// Handle Signup
function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const errorElement = document.getElementById('signupError');

    // Validate email format
    if (!isValidEmail(email)) {
        errorElement.textContent = 'Please enter a valid email address';
        return;
    }

    // Validate password length
    if (password.length < 6) {
        errorElement.textContent = 'Password must be at least 6 characters';
        return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        errorElement.textContent = 'Email already registered';
        return;
    }

    // Add new user
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));

    // Auto login
    currentUser = { name, email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    closeSignupModal();
    updateAuthUI();
    window.location.reload();
}

// Handle Logout
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    window.location.reload();
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Modal functions
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
    document.getElementById('loginError').textContent = '';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function openSignupModal() {
    document.getElementById('signupModal').style.display = 'block';
    document.getElementById('signupError').textContent = '';
}

function closeSignupModal() {
    document.getElementById('signupModal').style.display = 'none';
}

function switchToSignup() {
    closeLoginModal();
    openSignupModal();
}

function switchToLogin() {
    closeSignupModal();
    openLoginModal();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    if (event.target == loginModal) {
        closeLoginModal();
    }
    if (event.target == signupModal) {
        closeSignupModal();
    }
}

// Load featured products on homepage
function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;

    // Show first 6 products as featured
    const featuredProducts = products.slice(0, 6);
    
    featuredGrid.innerHTML = featuredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">₹${product.price}</p>
                <div class="product-buttons">
                    <button class="buy-btn" onclick="handlePurchase(${product.id})">🟩 Purchase</button>
                    <button class="negotiate-btn" onclick="openNegotiation(${product.id})">💬 Let's Negotiate</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load all products on products page
function loadAllProducts() {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;

    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">₹${product.price}</p>
                <div class="product-buttons">
                    <button class="buy-btn" onclick="handlePurchase(${product.id})">🟩 Purchase</button>
                    <button class="negotiate-btn" onclick="openNegotiation(${product.id})">💬 Let's Negotiate</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Handle direct purchase
function handlePurchase(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`Thank you for your purchase!\n\nProduct: ${product.name}\nPrice: ₹${product.price}\n\nBarter is happy to serve you 😊`);
    }
}

// Open negotiation chat
function openNegotiation(productId) {
    localStorage.setItem('negotiatingProduct', productId);
    window.location.href = 'chatbot.html';
}

// Load products by category
function loadProductsByCategory(category) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;

    let filteredProducts = products;
    if (category && category !== 'all') {
        filteredProducts = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">₹${product.price}</p>
                <div class="product-buttons">
                    <button class="buy-btn" onclick="handlePurchase(${product.id})">🟩 Purchase</button>
                    <button class="negotiate-btn" onclick="openNegotiation(${product.id})">💬 Let's Negotiate</button>
                </div>
            </div>
        </div>
    `).join('');
}
