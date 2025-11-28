let CurrentCart = JSON.parse(localStorage.getItem("cart")) || [];
let cartGrid = document.getElementById("cart-items");
let checkoutList = document.getElementById("checkout-list");
let totalPriceElement = document.getElementById("total-price");
let checkoutBtn=document.getElementById("checkout-btn");
renderCart();
function renderCart() {
    cartGrid.innerHTML = "";
    checkoutList.innerHTML = "";
    if (CurrentCart.length === 0) {
        cartGrid.innerHTML = "<h2 style='grid-column:1/-1; text-align:center;'>Cart is empty</h2>";
        totalPriceElement.textContent = "Rs 0/-";
        return;
    }
    let total = 0;
    CurrentCart.forEach((item, index) => {
        total += item.price;
        let card = document.createElement("div");
        card.classList.add("cart-card");

        card.innerHTML = `
            <img src="${item.image}" alt="Product Image">

            <div class="cart-info">
                <p><strong>Title :</strong> ${item.title}</p>
                <p><strong>Price :</strong> $${item.price}</p>
            </div>
        `;
        let removeBtn = document.createElement("button");
        removeBtn.classList.add("remove-btn");
        removeBtn.textContent = "Remove From Cart";

        removeBtn.addEventListener("click", () => {
            CurrentCart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(CurrentCart));
            renderCart();
        });

        card.appendChild(removeBtn);
        cartGrid.appendChild(card);
        let checkoutItem = document.createElement("p");
        checkoutItem.innerHTML = `
            ${index + 1}. ${item.title}
            <span>$${item.price}</span>
        `;
        checkoutList.appendChild(checkoutItem);
    });

   
    totalPriceElement.textContent = `Rs ${total*100}/-`;
}


checkoutBtn.addEventListener("click",()=>{
    window.location.href='../razorpay/index.html'
})