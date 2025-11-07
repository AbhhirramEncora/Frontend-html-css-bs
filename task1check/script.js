// Sample menu for demonstration
const menus = {
  "Pizza Palace": [
    { name: "Margherita Pizza", price: 299 },
    { name: "Veg Supreme", price: 349 },
    { name: "Cheese Burst", price: 399 },
  ],
  "Burger House": [
    { name: "Classic Veg Burger", price: 199 },
    { name: "Double Cheese Burger", price: 249 },
    { name: "Crispy Fries", price: 99 },
  ],
  "Biryani Hub": [
    { name: "Chicken Biryani", price: 299 },
    { name: "Mutton Biryani", price: 349 },
    { name: "Veg Biryani", price: 249 },
  ]
};

// ===== RESTAURANT PAGE =====
if (window.location.pathname.includes("restaurant.html")) {
  const params = new URLSearchParams(window.location.search);
  const restaurantName = params.get("name");
  document.getElementById("restaurant-name").textContent = restaurantName;

  const menuList = document.getElementById("menu-list");
  const menu = menus[restaurantName];

  menu.forEach(item => {
    const col = document.createElement("div");
    col.className = "col-md-4";
    col.innerHTML = `
      <div class="card shadow hover-card p-3">
        <h5>${item.name}</h5>
        <p class="text-muted">₹${item.price}</p>
        <input type="number" min="1" value="1" class="form-control mb-2 qty-input">
        <button class="btn btn-warning w-100" onclick="addToCart('${item.name}', ${item.price}, this)">Add to Cart</button>
      </div>`;
    menuList.appendChild(col);
  });
}

let cart = JSON.parse(localStorage.getItem("cart") || "[]");

function addToCart(name, price, btn) {
  const qty = btn.parentElement.querySelector(".qty-input").value;
  cart.push({ name, price, qty });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

// ===== CHECKOUT PAGE =====
if (window.location.pathname.includes("checkout.html")) {
  const cartDiv = document.getElementById("cart-items");
  const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");

  if (storedCart.length === 0) {
    cartDiv.innerHTML = "<p>No items in cart.</p>";
  } else {
    let total = 0;
    storedCart.forEach(item => {
      const cost = item.price * item.qty;
      total += cost;
      cartDiv.innerHTML += `<p>${item.name} (x${item.qty}) - ₹${cost}</p>`;
    });
    cartDiv.innerHTML += `<hr><h5>Total: ₹${total}</h5>`;
  }

  document.getElementById("address-form").addEventListener("submit", e => {
    e.preventDefault();
    localStorage.removeItem("cart");
    document.getElementById("order-message").textContent =
      "🎉 Order placed successfully! Your food will arrive soon.";
  });
}
