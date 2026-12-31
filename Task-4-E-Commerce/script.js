
const API_URL = "https://fakestoreapi.com/products";

let products = [];
let cart = [];

const productContainer = document.getElementById("productContainer");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCartBtn");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

const subtotalElement = document.getElementById("subtotal");
const taxElement = document.getElementById("tax");
const shippingElement = document.getElementById("shipping");
const totalElement = document.getElementById("total");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");
const orderMessage = document.getElementById("orderMessage");

// Fetch products from FakeStoreAPI
async function loadProducts() {
    message.textContent = "Loading products...";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products.");
        }

        products = await response.json();

        displayProducts(products);

        message.textContent = "";

    } catch (error) {
        message.textContent = "Error loading products. Please try again.";
        console.error(error);
    }
}

// Display product cards
function displayProducts(productList) {

    productContainer.innerHTML = "";

    if (productList.length === 0) {
        message.textContent = "No products found!";
        return;
    }

    message.textContent = "";

    productList.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const badge = product.rating.rate >= 4.5
            ? "Best Seller"
            : "Popular";

        card.innerHTML = `
            <span class="badge">${badge}</span>

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p class="rating">
                ⭐ ${product.rating.rate}
                (${product.rating.count} reviews)
            </p>

            <p class="price">$${product.price.toFixed(2)}</p>

            <button class="add-btn">
                Add to Cart
            </button>
        `;

        card.querySelector(".add-btn").addEventListener("click", () => {
            addToCart(product.id);
        });

        productContainer.appendChild(card);
    });
}

// Search products and filter categories
function filterProducts() {

    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.title.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "all" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Add product to cart
function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Increase or decrease quantity
function changeQuantity(productId, amount) {

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

// Remove product from cart
function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();
}

// Update cart display and calculations
function updateCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(item => {

        subtotal += item.price * item.quantity;
        totalItems += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">

            <div class="cart-item-info">

                <h4>${item.title}</h4>

                <p>$${item.price.toFixed(2)}</p>

                <div class="quantity-controls">

                    <button class="decrease">-</button>

                    <span>${item.quantity}</span>

                    <button class="increase">+</button>

                </div>

                <button class="remove-btn">Remove</button>

            </div>
        `;

        cartItem.querySelector(".decrease").addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        cartItem.querySelector(".increase").addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        cartItem.querySelector(".remove-btn").addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartItems.appendChild(cartItem);
    });

    const tax = subtotal * 0.10;
    const shipping = subtotal === 0 ? 0 : (subtotal >= 100 ? 0 : 5);
    const total = subtotal + tax + shipping;

    cartCount.textContent = totalItems;

    subtotalElement.textContent = "$" + subtotal.toFixed(2);
    taxElement.textContent = "$" + tax.toFixed(2);
    shippingElement.textContent = "$" + shipping.toFixed(2);
    totalElement.textContent = "$" + total.toFixed(2);

    checkoutBtn.disabled = cart.length === 0;
}

// Open shopping cart
cartBtn.addEventListener("click", () => {

    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");

});

// Close shopping cart
function closeCart() {

    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");

}

closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Search and category filtering
searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

// Open checkout modal
checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) return;

    orderMessage.textContent =
        "Your order total is " + totalElement.textContent +
        ". Click Confirm Order to complete your demo purchase.";

    checkoutModal.classList.add("active");

});

// Close checkout modal
closeModalBtn.addEventListener("click", () => {

    checkoutModal.classList.remove("active");

});

// Confirm order
confirmOrderBtn.addEventListener("click", () => {

    if (cart.length === 0) return;

    orderMessage.textContent =
        "🎉 Your order has been placed successfully!";

    confirmOrderBtn.style.display = "none";

    cart = [];
    updateCart();

    setTimeout(() => {

        checkoutModal.classList.remove("active");
        confirmOrderBtn.style.display = "inline-block";
        closeCart();

    }, 2000);

});

// Load products when page opens
loadProducts();

// Initialize cart
updateCart();


   
