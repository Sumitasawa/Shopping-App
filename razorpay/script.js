// Link for the documentation:
// https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/build-integration

// Add button code documentation:
// https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/build-integration#code-to-add-pay-button



let CurrentCart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;
CurrentCart.forEach(item => total += item.price);
document.getElementById("rzp-button1").onclick = function (e) {
  var options = {
    key: "rzp_test_Rl4IhyAJphYczD", // Enter the Key ID generated from the Dashboard
    amount: total * 10000, 
    currency: "INR",
    name: "Mohan Clothe Store",
    description: "This is your order", //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
    theme: {
      color: "#000",
    },
    image:
      "https://www.mintformations.co.uk/blog/wp-content/uploads/2020/05/shutterstock_583717939.jpg",
  };

  var rzpy1 = new Razorpay(options);
  rzpy1.open();
  // clear mycart - localStorage
  e.preventDefault();
};
