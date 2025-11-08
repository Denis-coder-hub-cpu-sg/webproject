// ======== ADD TO CART FUNCTIONALITY ========

// If there's no cart yet in local storage, create one
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Select all "Add to Cart" buttons (on shop.html)
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const productCard = button.parentElement;
        const name = productCard.querySelector("h3").innerText;
        const price = parseFloat(productCard.querySelector("p").innerText.replace("Ksh", "").trim());

        const product = { name, price, quantity: 1 };

        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert(`${name} added to cart!`);
    });
});
