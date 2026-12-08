const cart = JSON.parse(localStorage.getItem("cart")) || [];
const list = document.getElementById("cart-items");
const itemsCount = document.getElementById("items-count");
const totalText = document.getElementById("total");
const paymentButton = document.getElementById("payment");

function render() {
  let total = 0;
  let items = 0;
  list.innerHTML = "";

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    items += item.quantity;

    list.innerHTML += `
      <article class="cart-item">
        <div class="cart-image">?</div>

        <div class="cart-info">
          <h3>${item.name}</h3>
          <p class="price">$ ${item.price}</p>
          <div class="quantity">
            <button data-action="minus" data-index="${index}">-</button>
            <span>${item.quantity}</span>
            <button data-action="plus" data-index="${index}">+</button>
          </div>
        </div>

        <div class="cart-side">
          <strong>$ ${subtotal}</strong>
          <button class="remove" data-action="remove" data-index="${index}">Remove</button>
        </div>
      </article>`;
  });

  if (cart.length === 0) {
    list.innerHTML = "<p>Your cart is empty.</p>";
  }

  itemsCount.textContent = items;
  totalText.textContent = `$ ${total}`;
  paymentButton.hidden = cart.length === 0;
}

// One listener for all the buttons inside the list
list.onclick = event => {
  const { action, index } = event.target.dataset;
  if (!action) return; // the click was not on one of our buttons

  if (action === "plus") cart[index].quantity++;
  if (action === "minus") cart[index].quantity = Math.max(1, cart[index].quantity - 1);
  if (action === "remove") cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  render();
};

const paymentModal = document.getElementById("payment-modal");
const successModal = document.getElementById("success-modal");

// Account
const accountModal = document.getElementById("account-modal");
const emailInput = document.getElementById("email");

function openPayment() {
  document.getElementById("payment-total").textContent = totalText.textContent;
  paymentModal.showModal();
}

paymentButton.onclick = () => {
  if (localStorage.getItem("email")) {
    openPayment();               // the person already has an account
  } else {
    accountModal.showModal();
  }
};

document.getElementById("close-account").onclick = () => accountModal.close();

document.getElementById("save-account").onclick = () => {
  if (!emailInput.reportValidity()) return;  // shows the browser's own error message
  localStorage.setItem("email", emailInput.value);
  accountModal.close();
  openPayment();
};

document.getElementById("close-payment").onclick = () => paymentModal.close();

document.getElementById("pay").onclick = () => {
  const method = document.querySelector('input[name="method"]:checked').value;
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("success-text").textContent =
  `Your ${count} items were paid with ${method}. Order details for ${localStorage.getItem("email")}.`;

  paymentModal.close();
  cart.length = 0;                  // empties the list
  localStorage.removeItem("cart");  // empties the saved cart
  render();
  successModal.showModal();
};

// Rating
const ratingModal = document.getElementById("rating-modal");
const stars = document.querySelectorAll("#rating button");
let rating = 0;

function setRating(value) {
  rating = value;
  stars.forEach((star, index) => {
    star.classList.toggle("active", index < value); // lights up the stars up to the chosen one
  });
}

document.getElementById("rate").onclick = () => {
  setRating(0);
  document.getElementById("rating-text").value = "";
  document.getElementById("rating-hint").textContent = "";
  document.getElementById("rating-form").hidden = false;
  document.getElementById("rating-thanks").hidden = true;
  successModal.close();
  ratingModal.showModal();
};

stars.forEach((star, index) => {
  star.onclick = () => setRating(index + 1);
});

document.getElementById("close-rating").onclick = () => ratingModal.close();

document.getElementById("send-rating").onclick = () => {
  if (rating === 0) {
    document.getElementById("rating-hint").textContent = "Please choose a star rating.";
    return;
  }
  document.getElementById("rating-form").hidden = true;
  document.getElementById("rating-thanks").hidden = false;
};

render();