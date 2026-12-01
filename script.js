
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  let cart = [];

  function updateCart() {
    const count = document.getElementById("cart-count");
    if (count) count.textContent = cart.length;
  }

  window.addCart = function (name, price = 0) {
    cart.push({ name, price: Number(price) });
    updateCart();
    alert(name + " added to your bag.");
  };

  window.showCart = function () {
    if (!cart.length) {
      alert("Your bag is currently empty.");
      return;
    }

    const items = cart.map(item =>
      item.name + " - ₹" + item.price
    ).join("\n");

    const total = cart.reduce((sum, item) =>
      sum + item.price, 0
    );

    alert("YOUR BAG\n\n" + items + "\n\nTotal: ₹" + total);
  };
});
