
// Array to store cart items
let cart = [];

// Function to add food items
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();
}

// Function to update cart
function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty">Your cart is empty!</p>';
    }

    cart.forEach((item, index) => {

        total += item.price;

        let div = document.createElement("div");
        div.className = "cart-item";

        let name = document.createElement("span");
        name.textContent = item.name + " - ₹" + item.price;

        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        removeButton.onclick = function() {
            removeItem(index);
        };

        div.appendChild(name);
        div.appendChild(removeButton);

        cartItems.appendChild(div);

    });

    totalElement.textContent = total;
}

// Function to remove an item
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

// Function to clear entire cart
function clearCart() {

    cart = [];

    updateCart();
}
