
const WHATSAPP_NUMBER = "919432567312";

const products = [
  { id: 1, name: "Chocolate Fudge Cake", price: 25 },
  { id: 2, name: "Strawberry Delight", price: 28 },
  { id: 3, name: "Birthday Special", price: 35 },
  { id: 4, name: "Chocolate Brownie", price: 22 },
  { id: 5, name: "Fresh Fruit Cake", price: 30 },
  { id: 6, name: "Vanilla Celebration", price: 32 }
];

let cart = [];

function addToCart(productId) {
  const product = products.find(p => p.id === productId);

  if (!product) {
    alert("Product not found!");
    return;
  }

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  alert(product.name + " added to your cart!");
}

function updateCart() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartCount) cartCount.textContent = totalQuantity;
  if (cartTotal) cartTotal.textContent = "£" + totalPrice.toFixed(2);

  if (cartItems) {
    if (cart.length === 0) {
      cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
      cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div>
            <h4>${item.name}</h4>
            <p>£${item.price.toFixed(2)} each</p>
          </div>
          <div class="quantity-controls">
            <button onclick="decreaseQuantity(${item.id})">−</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQuantity(${item.id})">+</button>
            <button onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      `).join("");
    }
  }
}

function increaseQuantity(id) {
  const item = cart.find(p => p.id === id);
  if (item) {
    item.quantity++;
    updateCart();
  }
}

function decreaseQuantity(id) {
  const item = cart.find(p => p.id === id);
  if (item) {
    item.quantity--;
    if (item.quantity <= 0) {
      cart = cart.filter(p => p.id !== id);
    }
    updateCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  updateCart();
}

function openCart() {
  updateCart();
  document.getElementById("cartOverlay").classList.add("active");
}

function closeCart() {
  document.getElementById("cartOverlay").classList.remove("active");
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("Please add a cake to your cart first!");
    return;
  }

  let message = "Hello Sneha's Cake Shop! I would like to order:\n\n";

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = £${(item.price * item.quantity).toFixed(2)}\n`;
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  message += `\nTotal: £${total.toFixed(2)}\n\nPlease confirm my order. Thank you!`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}

function contactWhatsApp() {
  const message = "Hello Sneha's Cake Shop! I would like to know more about your cakes.";

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}

function filterProducts(category) {
  document.querySelectorAll(".product-card").forEach(card => {
    const show = category === "all" || card.dataset.category === category;
    card.style.display = show ? "" : "none";
  });

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    if (btn.getAttribute("onclick") === `filterProducts('${category}')`) {
      btn.classList.add("active");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  updateCart();
});
