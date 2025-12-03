// script.js

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Function to add items to cart
function addToCart(name, price, image) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${name} added to cart!`);
}

// Display items on cart page
function displayCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalContainer = document.getElementById("cart-total");
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
        totalContainer.textContent = "";
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        cartContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" width="80">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price} × ${item.quantity}</p>
        </div>
        <button class="btn" onclick="removeItem('${item.name}')">Remove</button>
      </div>
    `;
    });

    totalContainer.textContent = `Total: ₹${total}`;
}

// Remove item from cart
function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Proceed to checkout
function checkout() {
    window.location.href = "checkout.html";
}

// Payment simulation
function processPayment(e) {
    e.preventDefault();
    alert("✅ Payment Successful! Thank you for shopping with WhyCare 💖");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}