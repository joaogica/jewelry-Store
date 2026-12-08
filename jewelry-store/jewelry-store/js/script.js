// Carousel
const slides = document.querySelector(".slides");
const totalSlides = slides.children.length;
let current = 0;

function showSlide(index) {
  current = (index + totalSlides) % totalSlides; // loops back to the start or end
  slides.style.transform = `translateX(-${current * 100}%)`;
}

document.querySelector(".next").onclick = () => showSlide(current + 1);
document.querySelector(".prev").onclick = () => showSlide(current - 1);

// Product window and cart
// Example products: change the names and prices to your own
const products = [
  { name: "Product 1", price: 50 },
  { name: "Product 2", price: 80 },
  { name: "Product 3", price: 120 },
  { name: "Product 4", price: 200 },
  { name: "Product 5", price: 65 },
  { name: "Product 6", price: 90 },
  { name: "Product 7", price: 150 },
  { name: "Product 8", price: 75 },
  { name: "Product 9", price: 110 },
  { name: "Product 10", price: 180 },
  { name: "Product 11", price: 95 },
  { name: "Product 12", price: 140 }
];

const modal = document.getElementById("product-modal");
const quantityText = document.getElementById("quantity");
const addButton = document.getElementById("add-to-cart");
const cartLink = document.getElementById("checkout");
const cartCount = document.getElementById("cart-count");
let quantity = 1;
let selected = 0; // index of the product that was clicked

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function updateCartCount() {
  const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = total;
}

function setQuantity(value) {
  quantity = Math.max(1, value);
  quantityText.textContent = quantity;
}

document.querySelectorAll(".open-modal").forEach(button => {
  button.onclick = () => {
    selected = Number(button.dataset.id);
    document.getElementById("modal-name").textContent = products[selected].name;
    document.getElementById("modal-price").textContent = `$ ${products[selected].price}`;
    setQuantity(1);
    addButton.textContent = "Add to cart";
    cartLink.hidden = true;
    modal.showModal();
  };
});

addButton.onclick = () => {
  const cart = getCart();
  const product = products[selected];
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += quantity; // already in the cart: just add more
  } else {
    cart.push({ name: product.name, price: product.price, quantity });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  addButton.textContent = `Added ${quantity} to cart`;
  cartLink.hidden = false;
};

document.getElementById("plus").onclick = () => setQuantity(quantity + 1);
document.getElementById("minus").onclick = () => setQuantity(quantity - 1);
document.getElementById("close-modal").onclick = () => modal.close();

updateCartCount(); // shows the right number when the page loads
