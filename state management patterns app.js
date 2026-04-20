/* =========================
   STATE + STORE (Observer)
========================= */

const createStore = (initialState) => {
    let state = initialState;
    const listeners = [];

    return {
        getState: () => state,

        setState: (updates) => {
            state = { ...state, ...updates };
            saveState();
            listeners.forEach(l => l(state));
        },

        subscribe: (listener) => {
            listeners.push(listener);
            return () => {
                const i = listeners.indexOf(listener);
                listeners.splice(i, 1);
            };
        }
    };
};

/* =========================
   INITIAL STATE
========================= */

const store = createStore({
    products: [
        { id: 1, name: "Laptop", price: 999 },
        { id: 2, name: "Phone", price: 699 },
        { id: 3, name: "Headphones", price: 199 }
    ],
    cart: []
});

/* =========================
   PERSISTENCE
========================= */

function saveState() {
    localStorage.setItem("cartState", JSON.stringify(store.getState().cart));
}

function loadState() {
    const saved = localStorage.getItem("cartState");
    if (saved) {
        const state = store.getState();
        state.cart = JSON.parse(saved);
    }
}

/* =========================
   CART ACTIONS
========================= */

function addToCart(productId) {
    const state = store.getState();
    const cart = [...state.cart];

    const existing = cart.find(item => item.productId === productId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ productId, quantity: 1 });
    }

    store.setState({ cart });
}

function removeFromCart(productId) {
    const state = store.getState();
    const cart = state.cart.filter(item => item.productId !== productId);
    store.setState({ cart });
}

function updateQuantity(productId, change) {
    const state = store.getState();

    let cart = state.cart
        .map(item => {
            if (item.productId === productId) {
                return { ...item, quantity: item.quantity + change };
            }
            return item;
        })
        .filter(item => item.quantity > 0);

    store.setState({ cart });
}

function clearCart() {
    store.setState({ cart: [] });
}

/* =========================
   HELPERS
========================= */

function getCartTotal(state) {
    return state.cart.reduce((total, item) => {
        const product = state.products.find(p => p.id === item.productId);
        return total + product.price * item.quantity;
    }, 0);
}

function getCartCount(state) {
    return state.cart.reduce((count, item) => count + item.quantity, 0);
}

/* =========================
   RENDER UI
========================= */

function render(state) {
    renderProducts(state);
    renderCart(state);

    document.getElementById("cart-count").innerText = getCartCount(state);
    document.getElementById("cart-total").innerText = getCartTotal(state);
}

function renderProducts(state) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    state.products.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
            <div class="row">
                <strong>${p.name}</strong>
                <span>$${p.price}</span>
            </div>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        `;

        container.appendChild(div);
    });
}

function renderCart(state) {
    const container = document.getElementById("cart");
    container.innerHTML = "";

    state.cart.forEach(item => {
        const product = state.products.find(p => p.id === item.productId);

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div class="row">
                <strong>${product.name}</strong>
                <span>$${product.price}</span>
            </div>

            <div class="row">
                <button onclick="updateQuantity(${item.productId}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.productId}, 1)">+</button>
                <button onclick="removeFromCart(${item.productId})">Remove</button>
            </div>
        `;

        container.appendChild(div);
    });
}

/* =========================//
   INIT APP
//========================= */

store.subscribe(render);
loadState();
render(store.getState());