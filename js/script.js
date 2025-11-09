// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu diklik //
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// Klik diluar sidebar untuk menghilangkan nav
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

// Search Box Function
const searchIcon = document.querySelector("#search");
const searchBox = document.querySelector("#search-box");
const searchInput = document.querySelector("#search-input");

// klik ikon search
searchIcon.onclick = (e) => {
  e.preventDefault();
  searchBox.classList.toggle("active");
  searchInput.focus();
};

// Fitur pencarian produk
searchInput.addEventListener("keyup", function () {
  const searchTerm = this.value.toLowerCase();
  const products = document.querySelectorAll(".menu-card");

  products.forEach((product) => {
    const tittle = product
      .querySelector(".menu-card-tittle")
      .textContent.toLowerCase();
    if (tittle.includes(searchTerm)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});

// === CART FUNCTIONALITY ===
let cart = [];

const addCartButtons = document.querySelectorAll(".add-cart");
const cartItemsContainer = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const clearCartButton = document.querySelector("#clear-cart");

addCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const product = btn.parentElement;
    const title = product.querySelector(".menu-card-tittle").textContent;
    const priceText = product.querySelector(".menu-card-price").textContent;
    const price = parseInt(priceText.replace(/[^\d]/g, "")); // ambil angka dari "IDR 25k"

    const existing = cart.find((item) => item.title === title);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ title, price, qty: 1 });
    }

    updateCart();
  });
});

function updateCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <span>${item.title} (x${item.qty})</span>
      <button class="remove-item" data-index="${index}">Hapus</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartTotal.textContent = "Total: IDR " + total.toLocaleString();

  // tambahkan event hapus
  const removeButtons = document.querySelectorAll(".remove-item");
  removeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      removeItem(index);
    });
  });
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

clearCartButton.addEventListener("click", () => {
  cart = [];
  updateCart();
});

// === WhatsApp Contact Function ===
document.querySelector("#send-wa").addEventListener("click", function () {
  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;
  const phone = "6283897683818";

  const url =
    "https://wa.me/" +
    phone +
    "?text=" +
    encodeURIComponent(
      "Halo, saya " + name + ".\nEmail: " + email + "\nPesan: " + message
    );

  window.open(url, "_blank");
});
