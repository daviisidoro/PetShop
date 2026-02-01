// === DADOS INICIAIS ===
const initialProducts = [
    { id: 1, name: "Ração Premium", type: "food", price: 65.00, img: "https://images.unsplash.com/photo-1589924691195-41432c84c161?w=500" },
    { id: 2, name: "Antipulgas", type: "pharmacy", price: 35.50, img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500" },
    { id: 3, name: "Shampoo Pet", type: "pharmacy", price: 12.90, img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500" },
    { id: 4, name: "Biscoitos", type: "food", price: 4.50, img: "https://images.unsplash.com/photo-1582798358481-d199fb7347bb?w=500" }
];

// Produtos extras para o botão "Ver Loja Completa"
const extraProducts = [
    { id: 5, name: "Coleira LED", type: "acessory", price: 22.00, img: "https://images.unsplash.com/photo-1605631097495-2c53716d934f?w=500" },
    { id: 6, name: "Brinquedo Corda", type: "toy", price: 15.00, img: "https://images.unsplash.com/photo-1596707328590-093113945416?w=500" },
    { id: 7, name: "Cama Nuvem", type: "acessory", price: 120.00, img: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=500" },
    { id: 8, name: "Vitaminas", type: "pharmacy", price: 45.00, img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500" }
];

let currentProducts = [...initialProducts];
let cart = [];

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    renderShop('all');
    setupAccordion();
});

// === SCROLL SUAVE (CORREÇÃO: Faltava esta função) ===
function scrollToId(id) {
    const element = document.getElementById(id);
    if(element) {
        // Fecha menu mobile se estiver aberto ao clicar num link
        closeAllModals();
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// === LÓGICA DA LOJA ===
function renderShop(filter) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    
    // Filtra baseada na lista atual (que pode ter crescido com "Ver Mais")
    const list = filter === 'all' ? currentProducts : currentProducts.filter(p => p.type === filter);
    
    if(list.length === 0) {
        grid.innerHTML = '<p>Nenhum produto encontrado nesta categoria.</p>';
        return;
    }

    list.forEach(p => {
        const div = document.createElement('div');
        div.className = 'card product-card';
        // Determina a tag visualmente
        let tagText = 'Outros';
        if(p.type === 'food') tagText = 'Alimentação';
        if(p.type === 'pharmacy') tagText = 'Farmácia';
        if(p.type === 'toy') tagText = 'Brinquedo';
        if(p.type === 'acessory') tagText = 'Acessório';

        div.innerHTML = `
            <span class="product-tag">${tagText}</span>
            <img src="${p.img}" alt="${p.name}">
            <h4>${p.name}</h4>
            <div class="price-row">
                <span class="price">${p.price.toFixed(2)}€</span>
                <button class="add-btn" onclick="addToCart(${p.id})">+</button>
            </div>
        `;
        grid.appendChild(div);
    });
    
    // Atualiza visual das abas
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(t => t.classList.remove('active'));
    // Se o clique veio de um botão, ativa ele. Se não, ativa 'all'
    if(event && event.target.classList.contains('tab')) {
        event.target.classList.add('active');
    } else {
        document.querySelector('.tab').classList.add('active');
    }
}

function filterShop(type) { renderShop(type); }

// === FUNÇÃO CARREGAR MAIS (CORREÇÃO: Botão agora funciona) ===
function loadMoreProducts() {
    const btn = document.getElementById('load-more-btn');
    
    // Simula carregamento
    btn.innerText = "CARREGANDO...";
    setTimeout(() => {
        // Adiciona os extras à lista principal
        currentProducts = [...currentProducts, ...extraProducts];
        renderShop('all'); // Renderiza tudo
        btn.style.display = 'none'; // Esconde o botão pois acabou os produtos
    }, 800);
}

// === CARRINHO ===
function addToCart(id) {
    // Procura na lista completa (iniciais + extras)
    const allItems = [...initialProducts, ...extraProducts];
    const item = allItems.find(p => p.id === id);
    
    if(item) {
        cart.push(item);
        updateCartUI();
        // Abre carrinho
        document.getElementById('cart-sidebar').classList.add('open');
        document.getElementById('overlay').classList.add('active');
    }
}

function updateCartUI() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const badge = document.getElementById('cart-badge');
    
    container.innerHTML = '';
    let total = 0;
    
    if(cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; margin-top:20px;">O carrinho está vazio.</p>';
    }

    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.price.toFixed(2)}€</small>
                </div>
                <button onclick="removeFromCart(${index})" style="color:red; font-weight:bold; border:none; background:none; cursor:pointer; padding:5px;">
                    <i class="fas fa-trash"></i>
                </button>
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
        // Só fecha overlay se não tiver outro modal aberto
        if(!document.getElementById('mobile-nav').classList.contains('open') && 
           !document.getElementById('booking-modal').classList.contains('active')) {
            overlay.classList.remove('active');
        }
    } else {
        closeAllModals(); // Fecha outros para abrir o carrinho limpo
        sidebar.classList.add('open');
        overlay.classList.add('active');
    }
}

// === MOBILE MENU ===
function toggleMobileMenu() {
    const nav = document.getElementById('mobile-nav');
    const overlay = document.getElementById('overlay');
    
    if(nav.classList.contains('open')) {
        nav.classList.remove('open');
        overlay.classList.remove('active');
    } else {
        closeAllModals(); // Fecha carrinho se estiver aberto
        nav.classList.add('open');
        overlay.classList.add('active');
    }
}

// === MODAL DE AGENDAMENTO ===
function openBooking(type) {
    closeAllModals(); // Garante que fecha menu mobile/carrinho antes
    
    const modal = document.getElementById('booking-modal');
    const overlay = document.getElementById('overlay');
    
    modal.classList.add('active');
    overlay.classList.add('active');
    
    // Auto-seleciona o serviço no select
    if(type) {
        const select = document.getElementById('service-select');
        const options = Array.from(select.options);
        const optionToSelect = options.find(item => item.text.includes(type));
        if(optionToSelect) select.value = optionToSelect.value;
    }
}

function closeBooking() {
    document.getElementById('booking-modal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// === FORMULÁRIO (CORREÇÃO: Feedback Visual) ===
function handleBookingSubmit(event) {
    event.preventDefault(); // Impede recarregar página
    
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    
    // Feedback visual
    btn.innerText = "ENVIANDO...";
    btn.style.backgroundColor = "#4ECDC4"; // Verde
    
    setTimeout(() => {
        alert('Agendamento Confirmado! Entraremos em contacto.');
        event.target.reset(); // Limpa formulário
        closeBooking();
        
        // Reseta botão
        btn.innerText = originalText;
        btn.style.backgroundColor = ""; 
    }, 1000);
}

// === UTILS ===
function closeAllModals() {
    document.getElementById('mobile-nav').classList.remove('open');
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('booking-modal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function setupAccordion() {
    const acc = document.getElementsByClassName("acc-btn");
    for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            // Fecha outros (Opcional, mas bom para UX)
            const active = document.querySelector(".acc-item.active");
            if(active && active !== this.parentElement) {
                active.classList.remove("active");
            }
            this.parentElement.classList.toggle("active");
        });
    }
}
