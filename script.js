let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  // Check if the item is available
  let foodCards = document.querySelectorAll('.food-card');
  let isAvailable = false;
  
  foodCards.forEach(card => {
    if (card.querySelector('h3').textContent.trim() === name.trim() && card.classList.contains('available')) {
      isAvailable = true;
    }
  });
  
  if (!isAvailable) {
    alert("Sorry, this item is currently out of stock!");
    return;
  }
  
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Item added to cart");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let total = cart.reduce((sum, item) => sum + item.price, 0);
  
  // Clear cart
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  
  // Hide cart items and total
  document.getElementById("cartItems").innerHTML = "";
  document.getElementById("total").innerText = "";
  document.getElementById("checkoutBtn").style.display = "none";
  
  // Show success message
  let successMessage = document.getElementById("successMessage");
  successMessage.innerText = `✅ Order placed successfully! Total: Rs. ${total}. Thank you for your order.`;
  successMessage.style.display = "block";
}

function setTheme(theme) {
  document.body.className = theme === 'dark' ? 'dark-mode' : '';
  localStorage.setItem('theme', theme);
  
  // Update button states
  document.getElementById('lightModeBtn').classList.toggle('active', theme === 'light');
  document.getElementById('darkModeBtn').classList.toggle('active', theme === 'dark');
}

function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  setTheme(savedTheme);
}

window.onload = function () {
  // Load saved theme
  loadTheme();
  
  let cartItems = document.getElementById("cartItems");
  let total = 0;

  if (cartItems) {
    cart.forEach(item => {
      let li = document.createElement("li");
      li.innerText = item.name + " - Rs." + item.price;
      cartItems.appendChild(li);
      total += item.price;
    });
    document.getElementById("total").innerText = "Total: Rs. " + total;
  }

  // Handle contact form submission
  let contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
      event.preventDefault();
      let name = document.getElementById("name").value;
      let email = document.getElementById("email").value;
      let message = document.getElementById("message").value;
      alert(`Thank you ${name}! Your message has been sent.`);
      contactForm.reset();
    });
  }
};
