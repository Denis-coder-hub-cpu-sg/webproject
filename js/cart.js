// ======== DISPLAY CART ITEMS ========

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartTableBody = document.getElementById("cart-items");

if (cartTableBody) {
    displayCart();
}

function displayCart() {
    cartTableBody.innerHTML = "";
    let grandTotal = 0;

    cart.forEach((item, index) => {
        const total = item.price * item.quantity;
        grandTotal += total;

        const row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.price}</td>
                <td>${item.quantity}</td>
                <td>${total}</td>
                <td><button onclick="removeItem(${index})">Remove</button></td>
            </tr>
        `;
        cartTableBody.innerHTML += row;
    });

    document.getElementById("grand-total").innerText = grandTotal;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}
