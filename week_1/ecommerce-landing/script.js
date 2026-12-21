let count = 0;
const cartCount = document.getElementById("cartCount");

document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = String(count);
  });
});
