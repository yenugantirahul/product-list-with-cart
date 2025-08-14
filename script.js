window.addEventListener("DOMContentLoaded", () => {
  const allProducts = document.querySelectorAll(".product");
  const totalCountEl = document.querySelector(".total-items");
  const allOrders = document.querySelector(".orders");
  const orderTotal = document.querySelector(".order-amount");
  const orderTotal1 = document.getElementsByClassName("order-amount")[1];
  const costPanel = document.querySelector(".total-cost");
  const costPanel1 = document.getElementsByClassName("total-cost")[1];
  const deliverMessage = document.querySelector(".delivery-message");
  const confirmOrder = document.querySelector(".confirm-order");
  const modal = document.getElementsByClassName("order-modal")[0];
  const modalContent = document.getElementsByClassName("modal-content")[0];
  const orderedItems = document.getElementsByClassName("ordered-items")[0];
  const reset = document.querySelector(".start-new");
  // Refreshes UI from localStorage
  function updateCart() {
    let totalItems = 0;
    let totalCost = 0;
    let ordersHtml = "";

    allProducts.forEach((product) => {
      const type = product.querySelector(".type").textContent;
      const price = Number(
        product.querySelector(".price").textContent.substring(1)
      );
      const count = parseInt(localStorage.getItem(type)) || 0;

      const countBox = product.querySelector(".addorremove");
      const countDisplay = countBox.querySelector(".count");

      if (count > 0) {
        // Update product counter
        countBox.style.display = "flex";
        countDisplay.textContent = count;

        // Update totals
        totalItems += count;
        totalCost += price * count;

        // Add to orders list
        ordersHtml += `
          <div class="order-details">
            <div class="order-name">
              <div><p class="product-name">${type}</p></div>
              <div class="price-box">
                <p class="product-quantity">${count}*</p>
                <p class="product-price">@$${price}</p>
                <p class="product-total-price">@${price * count}</p>
              </div>
            </div>
            <button class="remove-order" data-type="${type}">
              <img height="15px" src="./assets/images/icon-remove-item.svg"/>
            </button>
          </div>
          <div class="horizontal-line"></div>
        `;
      } else {
        // Hide counter if product not in cart
        countBox.style.display = "none";
        countDisplay.textContent = "";
      }
    });

    // Update cart total count
    totalCountEl.textContent = totalItems;

    // Update orders section
    if (totalItems > 0) {
      allOrders.innerHTML = ordersHtml;
      orderedItems.innerHTML = ordersHtml;
      costPanel.style.display = "flex";
      costPanel1.style.display = "flex";
      deliverMessage.style.display = "flex";
      confirmOrder.style.display = "flex";
      orderTotal.textContent = `$${totalCost}`;
      orderTotal1.textContent = `$${totalCost}`;
    } else {
      allOrders.innerHTML = `
        <img height="200px" src="./assets/images/illustration-empty-cart.svg" />
        <p class="message">Your added items will appear here</p>
      `;
      deliverMessage.style.display = "none";
      confirmOrder.style.display = "none";
      costPanel.style.display = "none";
      orderTotal.textContent = "$0";
      modal.style.display = "none";
    }

    // Add remove handlers
    document.querySelectorAll(".remove-order").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-type");
        localStorage.removeItem(type);
        updateCart();
      });
    });
  }

  // Change quantity by delta (+1 or -1)
  function changeQuantity(type, delta) {
    let count = parseInt(localStorage.getItem(type)) || 0;
    count += delta;
    if (count > 0) {
      localStorage.setItem(type, count);
    } else {
      localStorage.removeItem(type);
    }
    updateCart();
  }

  // Attach event listeners to each product
  allProducts.forEach((product) => {
    const type = product.querySelector(".type").textContent;
    const addToCartBtn = product.querySelector(".add-to-cart");
    const incrementBtn = product.querySelector(".increment");
    const decrementBtn = product.querySelector(".decrement");

    addToCartBtn.addEventListener("click", () => changeQuantity(type, 1));
    incrementBtn.addEventListener("click", () => changeQuantity(type, 1));
    decrementBtn.addEventListener("click", () => changeQuantity(type, -1));
  });

  confirmOrder.addEventListener("click", () => {
    modal.style.display = "flex";
    orderedItems.innerHTML = ordersHtml;
  });

  reset.addEventListener("click", () => {
    localStorage.clear();
    updateCart();
  });

  // Initial UI load
  updateCart();
});
