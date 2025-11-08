// ======== CHECKOUT WITH M-PESA ========

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        let totalAmount = document.getElementById("grand-total").innerText;
        alert(`Proceeding to M-Pesa payment of Ksh ${totalAmount}...`);
        alert("Payment successful! Thank you for shopping with Campus Gadgets.");

        // Clear the cart
        localStorage.removeItem("cart");
        location.reload();
    });
}
