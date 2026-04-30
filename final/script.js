let cartCount = 0;

function addToCart(button) {
  cartCount++;
  document.getElementById("cart-count").innerText = `Cart: ${cartCount}`;
  const product = button.parentElement;
  const name = product.getAttribute("data-name");
  const price = product.getAttribute("data-price");
  console.log(`Added ${name} - $${price} to cart`);
}
