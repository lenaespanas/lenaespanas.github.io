const WHATSAPP_NUMBER = "2290144887326";

/* ============ THEME ============ */
(function initTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') document.body.classList.add('dark-mode');
    updateThemeIcon();
})();

function updateThemeIcon() {
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
}

/* ============ MOBILE MENU ============ */
function initMenu() {
    const toggle = document.getElementById('menu-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => links.classList.toggle('open'));
    }
}

/* ============ PRODUCTS ============ */
const products = [
    { id:1,  name:"Leña de Roble Premium",      desc:"Roble seco, ideal para chimeneas. Saco 25 kg.", price:100, badge:"BÁSICO" },
    { id:2,  name:"Leña de Encina",             desc:"Alta densidad y larga duración. Saco 25 kg.", price:100, badge:"BÁSICO" },
    { id:3,  name:"Leña de Haya",               desc:"Buena combustión y aroma agradable. Saco 25 kg.", price:100, badge:"BÁSICO" },
    { id:4,  name:"Leña de Fresno",             desc:"Excelente poder calorífico. Saco 25 kg.", price:100, badge:"BÁSICO" },
    { id:5,  name:"Leña de Abedul",             desc:"Llama viva y brillante. Saco 25 kg.", price:100, badge:"BÁSICO" },
    { id:6,  name:"Leña de Roble Extra Seca",   desc:"Roble de primera, secado 2 años. Saco 50 kg.", price:180, badge:"PREMIUM" },
    { id:7,  name:"Leña de Olivo",              desc:"Aroma intenso y alto poder calorífico. Saco 50 kg.", price:180, badge:"PREMIUM" },
    { id:8,  name:"Leña de Almendro",           desc:"Madera dura y gran rendimiento. Saco 50 kg.", price:180, badge:"PREMIUM" },
    { id:9,  name:"Leña de Cerezo",             desc:"Aroma dulce y agradable. Saco 50 kg.", price:180, badge:"PREMIUM" },
    { id:10, name:"Leña de Castaño",            desc:"Buena duración y chispas mínimas. Saco 50 kg.", price:180, badge:"PREMIUM" },
    { id:11, name:"Roble Premium Gran Formato", desc:"Roble seleccionado, secado 3 años. Palé 100 kg.", price:250, badge:"ÉLITE" },
    { id:12, name:"Leña Mixta Premium",         desc:"Mezcla de robles y encinas. Palé 100 kg.", price:250, badge:"ÉLITE" },
    { id:13, name:"Encina Extra",               desc:"Máximo poder calorífico y duración. Palé 100 kg.", price:250, badge:"ÉLITE" },
    { id:14, name:"Olivo Seleccionado",         desc:"Olivo de primera calidad. Palé 100 kg.", price:250, badge:"ÉLITE" },
    { id:15, name:"Leña Premium Gourmet",       desc:"Selección especial de las mejores maderas. Palé 100 kg.", price:250, badge:"ÉLITE" }
];

let selectedProduct = null;

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="product-image-wrap">
                <img src="${p.id}.jpg" alt="${p.name}" class="product-img" loading="lazy"
                     onerror="this.style.display='none'; this.parentElement.classList.add('no-img');">
                <span class="product-badge">${p.badge}</span>
            </div>
            <div class="product-body">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-price">${p.price} € <small>/ unidad</small></div>
                <button class="btn btn-primary order-btn" data-id="${p.id}">Pedir por WhatsApp</button>
            </div>
        </div>
    `).join('');

    grid.querySelectorAll('.order-btn').forEach(btn =>
        btn.addEventListener('click', e => openOrderModal(+e.currentTarget.dataset.id))
    );
}

function openOrderModal(id) {
    selectedProduct = products.find(p => p.id === id);
    if (!selectedProduct) return;

    const img = document.getElementById('modal-product-img');
    if (img) img.src = `${selectedProduct.id}.jpg`;

    document.getElementById('modal-product-info').textContent =
        `${selectedProduct.name} — ${selectedProduct.price} €`;
    const form = document.getElementById('order-form');
    form.reset();
    document.getElementById('precio').value = selectedProduct.price + ' €';
    document.getElementById('order-modal').classList.add('active');
}

function closeOrderModal() {
    document.getElementById('order-modal').classList.remove('active');
}

function sendOrder(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const pais = document.getElementById('pais').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    if (!nombre || !apellido || !pais || !telefono) {
        alert('Por favor, completa todos los campos.');
        return;
    }
    const msg =
        `🪵 *NUEVO PEDIDO - Leña de Calefacción*%0A%0A` +
        `📦 *Producto:* ${selectedProduct.name}%0A` +
        `💰 *Precio:* ${selectedProduct.price} €%0A%0A` +
        `👤 *Nombre:* ${nombre}%0A` +
        `👤 *Apellido:* ${apellido}%0A` +
        `🌍 *País:* ${pais}%0A` +
        `📞 *Teléfono:* ${telefono}%0A%0A` +
        `✅ *Pedido listo para confirmar*`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    closeOrderModal();
}

/* ============ CONTACT FORM ============ */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const nombre = document.getElementById('c-nombre').value.trim();
        const email = document.getElementById('c-email').value.trim();
        const asunto = document.getElementById('c-asunto').value.trim();
        const mensaje = document.getElementById('c-mensaje').value.trim();
        const msg =
            `📩 *NUEVO MENSAJE - Leña de Calefacción*%0A%0A` +
            `👤 *Nombre:* ${nombre}%0A` +
            `📧 *Email:* ${email}%0A` +
            `📌 *Asunto:* ${asunto}%0A%0A` +
            `💬 *Mensaje:*%0A${mensaje}`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
        form.reset();
    });
}

/* ============ IMÁGENES BOSS ============ */
function initBossImages() {
    const boss1 = document.getElementById('img-boss1');
    if (boss1) {
        boss1.innerHTML = `<img src="BOSS1.jpg" alt="Nuestro equipo" class="boss-img"
            onerror="this.style.display='none'; this.parentElement.classList.add('no-img');">`;
    }
    const boss2 = document.getElementById('img-boss2');
    if (boss2) {
        boss2.innerHTML = `<img src="BOSS2.jpg" alt="Nuestra misión" class="boss-img"
            onerror="this.style.display='none'; this.parentElement.classList.add('no-img');">`;
    }
    const bossInicio = document.getElementById('img-boss-inicio');
    if (bossInicio) {
        bossInicio.innerHTML = `<img src="BOSS2.jpg" alt="Nuestra historia" class="boss-img"
            onerror="this.style.display='none'; this.parentElement.classList.add('no-img');">`;
    }
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    renderProducts();
    initContactForm();
    initBossImages();

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const closeBtn = document.getElementById('close-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeOrderModal);
    const orderForm = document.getElementById('order-form');
    if (orderForm) orderForm.addEventListener('submit', sendOrder);
    const modal = document.getElementById('order-modal');
    if (modal) modal.addEventListener('click', e => { if (e.target.id === 'order-modal') closeOrderModal(); });

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOrderModal(); });
});