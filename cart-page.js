document.addEventListener("DOMContentLoaded", () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const container = document.querySelector(".cart-items");
    const totalEl = document.querySelector(".total");

    function renderCart() {
        container.innerHTML = "";
        let total = 0;

        if(cart.length === 0){
            container.innerHTML = "<h3>Кошик порожній</h3>";
            totalEl.textContent = "";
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
                    <span class="qty">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeItem(${item.id})">🗑️ Видалити</button>
                </div>
            `;
            container.appendChild(div);
        });

        totalEl.textContent = "Разом: " + total + " грн";
    }

    window.changeQty = function(id, delta){
        const item = cart.find(p => p.id === id);
        if(!item) return;
        item.qty += delta;
        if(item.qty <= 0){
            cart = cart.filter(p => p.id !== id);
        }
        saveCart();
    }

    window.removeItem = function(id){
        cart = cart.filter(p => p.id !== id);
        saveCart();
    }

    function saveCart(){
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }

    window.openCheckout = function(){
        const checkout = document.querySelector(".checkout");
        checkout.style.display = "block";
        checkout.scrollIntoView({behavior:"smooth"});
    }

    window.confirmOrder = function(){
        if(cart.length===0){
            alert("Ваш кошик порожній!");
            return;
        }
        alert("Дякуємо! Ваше замовлення оформлено.");
        cart = [];
        localStorage.removeItem("cart");
        renderCart();
        updateCartCount();
        document.querySelector(".checkout").style.display = "none";
    }

    function updateCartCount(){
        const countEl = document.querySelector(".cart-count");
        const count = cart.reduce((sum,item)=>sum+item.qty,0);
        if(countEl) countEl.textContent = count;
    }

    renderCart();
    updateCartCount();
});