const searchInput = document.getElementById("menu-search");
const foodCards = document.querySelectorAll(".food-card");
const cartItemsBox = document.querySelector(".cart-items");
const totalBox = document.querySelector(".total-box");
const placeOrderBtn = document.querySelector(".place-order-btn");

let cart = [];


function getPrice(text) {
  const match = text.match(/P(\d+)/i);
  return match ? Number(match[1]) : 0;
}


function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCart();
}


function updateCart() {
  cartItemsBox.innerHTML = "";
  let total = 0;


  cart.forEach((item, index) => {
    total += item.price * item.qty;


    const pill = document.createElement("div");
    pill.className = "cart-pill";
    pill.innerHTML = `
      <span>${item.name}</span>
      <span class="cart-controls">
        <button type="button" class="minus-btn" title="Decrease or remove">-</button>
        <span class="qty-badge">x${item.qty}</span>
        <button type="button" class="plus-btn" title="Add one more">+</button>
      </span>
    `;


    pill.querySelector(".minus-btn").addEventListener("click", () => {
      if (item.qty > 1) {
        item.qty -= 1;
      } else {
        cart.splice(index, 1);
      }
      updateCart();
    });


    pill.querySelector(".plus-btn").addEventListener("click", () => {
      item.qty += 1;
      updateCart();
    });


    cartItemsBox.appendChild(pill);
  });


  totalBox.innerHTML = `
    <span>TOTAL:</span>
    <span>PHP ${total.toFixed(2)}</span>
  `;
}


foodCards.forEach((card) => {
  const name = card.querySelector(".item-title").textContent.trim();
  const price = getPrice(name);


  card.querySelector(".cart-icon-btn").addEventListener("click", () => addToCart(name, price));
  card.querySelector(".buy-btn").addEventListener("click", () => addToCart(name, price));
});


searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();
  foodCards.forEach((card) => {
    const title = card.querySelector(".item-title").textContent.toLowerCase();
    card.style.display = title.includes(keyword) ? "flex" : "none";
  });
});


placeOrderBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty! Select a snack or meal first.");
    return;
  }


  const summary = cart.map((item) => `${item.name} x${item.qty}`).join(", ");
  alert("Order placed: " + summary);
  cart = [];
  updateCart();
});


updateCart();