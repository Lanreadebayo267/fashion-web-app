const products = [
  { name: "Linen Overshirt", price: 120, image: "assets/images/overshirt.jpg" },
  { name: "Tailored Wool Trousers", price: 180, image: "assets/images/trousers.jpg" },
  { name: "Minimalist Leather Jacket", price: 350, image: "assets/images/jacket.jpg" },
  { name: "Cashmere Knit Tee", price: 140, image: "assets/images/tee.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("products");

function updateCartStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  cart.push(product);
  updateCartStorage();
  updateCartCount();
}

function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = cart.length;
}

function render(items) {
  container.innerHTML = "";

  items.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
      <img src="${item.image}" />
      <h3>${item.name}</h3>
      <p>$${item.price}</p>
      <button>Add to Bag</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      addToCart(item);
    });

    container.appendChild(div);
  });
}

function filterProducts(type) {
  if (type === "under200") {
    render(products.filter(p => p.price < 200));
  } else if (type === "above200") {
    render(products.filter(p => p.price >= 200));
  } else {
    render(products);
  }
}

render(products);
updateCartCount();