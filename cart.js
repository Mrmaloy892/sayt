// Ініціалізація кошика
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// --- Додавання товару ---
function addToCart(id, name, price, img) {
    let item = cart.find(p => p.id === id);
    if (item) {
        item.qty += 1;
    } else {
        cart.push({id, name, price, img, qty:1});
    }
    saveCart();
    showAddedNotification(name);
}

// --- Збереження кошика ---
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCart(); // Оновлюємо кошик при зміні
}

// --- Підрахунок товарів у шапці ---
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const el = document.querySelector(".cart-count");
    if(el) el.textContent = count;
}

// --- Сповіщення про додання в кошик ---
function showAddedNotification(name) {
    const notification = document.createElement("div");
    notification.classList.add("cart-notification");
    notification.textContent = `✅ ${name} додано в кошик!`;
    document.body.appendChild(notification);

    Object.assign(notification.style, {
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: "#d78c1d",
        color: "#fff",
        padding: "12px 20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        fontWeight: "bold",
        zIndex: 1000,
        opacity: 0,
        transition: "opacity 0.5s"
    });

    setTimeout(()=> notification.style.opacity = 1, 50);
    setTimeout(()=> {
        notification.style.opacity = 0;
        setTimeout(()=> notification.remove(), 500);
    }, 2000);
}

// --- Відкриття форми оформлення ---
function openCheckout() {
    const checkout = document.querySelector(".checkout");
    if(checkout){
        checkout.style.display = "block";
        checkout.scrollIntoView({behavior: "smooth"});
    }
}

// --- Підтвердження замовлення ---
function confirmOrder() {
    if(cart.length === 0){
        alert("Ваш кошик порожній!");
        return;
    }
    alert("Дякуємо! Ваше замовлення оформлено.");
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
    updateCartCount();
    const checkout = document.querySelector(".checkout");
    if(checkout) checkout.style.display = "none";
}

// --- Зміна кількості товару ---
function changeQty(id, delta) {
    const item = cart.find(p => p.id === id);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0){
        cart = cart.filter(p => p.id !== id);
    }
    saveCart();
}

// --- Видалення товару ---
function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    saveCart();
}

// --- Відображення кошика ---
function renderCart() {
    const container = document.querySelector(".cart-items");
    const totalEl = document.querySelector(".total");
    if(!container) return;

    container.innerHTML = "";
    let total = 0;

    if(cart.length === 0){
        container.innerHTML = "<h3>Кошик порожній</h3>";
        if(totalEl) totalEl.textContent = "";
        return;
    }

    cart.forEach(item => {
        total += item.price * item.qty;
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <div class="item-left">
                <img src="${item.img}" alt="${item.name}" width="80">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price} грн</p>
                </div>
            </div>
            <div class="item-right">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeItem(${item.id})">🗑️ Видалити</button>
            </div>
        `;
        container.appendChild(div);
    });

    if(totalEl) totalEl.textContent = "Разом: " + total + " грн";
}

// --- Ініціалізація при завантаженні ---
document.addEventListener("DOMContentLoaded", ()=>{
    renderCart();
    updateCartCount();
});