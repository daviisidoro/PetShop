// === DADOS ===
const products = [
    { id: 1, name: "Ração Premium", type: "food", price: 65.00, img: "https://images.unsplash.com/photo-1589924691195-41432c84c161?w=500" },
    { id: 2, name: "Antipulgas", type: "pharmacy", price: 35.50, img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500" },
    { id: 3, name: "Shampoo Pet", type: "pharmacy", price: 12.90, img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500" },
    { id: 4, name: "Biscoitos", type: "food", price: 4.50, img: "https://images.unsplash.com/photo-1582798358481-d199fb7347bb?w=500" }
];

let cart = [];

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    renderShop('all');
    setupAccordion();
});

// === MOBILE MENU ===
function toggleMobileMenu() {
    const nav = document.getElementById('mobile-nav');
    const overlay = document.getElementById('overlay');
    
    if(nav.classList.contains('open')) {
        nav.classList.remove('open');
        overlay.classList.remove('active');
    } else {
        nav.classList.add('open');
        overlay.classList.add('active');
    }
}

// === SHOP LOGIC ===
function renderShop(filter) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    const list = filter === 'all' ? products : products.filter(p => p.type === filter);
    
    list.forEach(p => {
        const div = document.createElement('div');
        div.className = 'card product-card';
        div.innerHTML = `
            <span class="product-tag">${p.type === 'food' ? 'Alimentação' : 'Farmácia'}</span>
            <img src="${p.img}" alt="${p.name}">
            <h4>${p.name}</h4>
            <div class="price-row">
                <span class="price">${p.price.toFixed(2)}€</span>
                <button class="add-btn" onclick="addToCart(${p.id})">+</button>
            </div>
        `;
        grid.appendChild(div);
    });
    
    // Update tabs visual
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(t => t.classList.remove('active'));
    event?.target.classList.add('active');
}

function filterShop(type) { renderShop(type); }

// === CART ===
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
    document.getElementById('cart-sidebar').classList.add('open');
    document.getElementById('overlay').classList.add('active');
}

function updateCartUI() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const badge = document.getElementById('cart-badge');
    container.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div class="cart-item">
                <div><strong>${item.name}</strong><br>${item.price.toFixed(2)}€</div>
                <button onclick="removeFromCart(${index})" style="color:red;font-weight:bold;border:none;background:none;">X</button>
            </div>`;
    });
    totalEl.innerText = total.toFixed(2) + "€";
    badge.innerText = cart.length;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    if(sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        // Só fecha overlay se menu mobile tb estiver fechado
        if(!document.getElementById('mobile-nav').classList.contains('open')) {
            overlay.classList.remove('active');
        }
    } else {
        sidebar.classList.add('open');
        overlay.classList.add('active');
    }
}

// === ACCORDION ===
function setupAccordion() {
    const acc = document.getElementsByClassName("acc-btn");
    for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            this.parentElement.classList.toggle("active");
        });
    }
}

// === MODALS ===
function openBooking(type) {
    document.getElementById('booking-modal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
    if(type) document.getElementById('service-select').value = type === 'Banho' ? 'Banho & Tosa' : type === 'Consulta' ? 'Consulta Veterinária' : 'Hotelzinho';
}

function closeBooking() {
    document.getElementById('booking-modal').classList.remove('active');
    if(!document.getElementById('cart-sidebar').classList.contains('open') && !document.getElementById('mobile-nav').classList.contains('open')) {
        document.getElementById('overlay').classList.remove('active');
    }
}

function closeAllModals() {
    document.getElementById('mobile-nav').classList.remove('open');
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('booking-modal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}