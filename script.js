document.addEventListener("DOMContentLoaded", () => {
  console.log("Luna Flora script loaded 🌸");

  const cartBadge = document.getElementById("cart-count");
  let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

  // Обновление бейджа
  function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) cartBadge.textContent = totalItems;
  }

  updateCartBadge();

  // Обработчики счетчиков
  document.querySelectorAll(".product-card").forEach(card => {
    const minusBtn = card.querySelector(".qty-btn.minus");
    const plusBtn = card.querySelector(".qty-btn.plus");
    const qtyValue = card.querySelector(".qty-value");
    const addBtn = card.querySelector(".js-add-cart");

    if (!minusBtn || !plusBtn || !qtyValue || !addBtn) return;

    // Счетчик +/-
    plusBtn.addEventListener("click", () => {
      let value = parseInt(qtyValue.textContent);
      qtyValue.textContent = value + 1;
    });

    minusBtn.addEventListener("click", () => {
      let value = parseInt(qtyValue.textContent);
      if (value > 0) qtyValue.textContent = value - 1;
    });

    // Добавление в корзину
    addBtn.addEventListener("click", () => {
      const name = card.querySelector(".product-name").textContent;
      const price = parseInt(card.querySelector(".product-price").textContent);
      const image = card.querySelector("img").src;
      const quantity = parseInt(qtyValue.textContent);

      if (quantity <= 0) {
        alert("Выберите количество 🌸");
        return;
      }

      // Проверяем, есть ли товар уже в корзине
      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({ name, price, image, quantity });
      }

      localStorage.setItem("cartItems", JSON.stringify(cart));
      updateCartBadge();

      addBtn.classList.add("added");
      setTimeout(() => addBtn.classList.remove("added"), 300);
    });
  });
});