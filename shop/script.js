let CurrUser = JSON.parse(localStorage.getItem("CurrentUser"));


let mensSection = document.getElementById("mensClothing");
let womensSection = document.getElementById("womensClothing");
let jewellerySection = document.getElementById("jewellery");
let electronicsSection = document.getElementById("electronics");


if(!CurrUser){
  setTimeout(() => { window.location.href = "../login/login.html"; }, 1500);
}else{
const colors = ["red", "green", "blue", "black", "white"];
const sizes = ["XS", "S", "M", "L", "XL"];


function getRandomItems(arr) {
  let count = Math.floor(Math.random() * arr.length) + 1;
  let shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
}
// ✅ Products
let allProducts = [];
let products = [];

function renderProducts(products) {
  mensSection.querySelector(".items").innerHTML = "";
  womensSection.querySelector(".items").innerHTML = "";
  jewellerySection.querySelector(".items").innerHTML = "";
  electronicsSection.querySelector(".items").innerHTML = "";

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <div class="info">${product.title}</div>
      <div class="row">
        <div class="price">Price: $${product.price}</div>
        <div class="sized">Sizes: ${product.sizes?.join(", ") || "N/A"}</div>
      </div>
      <div class="colors">
        Colors:
        <div class="row">
          ${product.colors?.map(c => `<div class="circle" style="background-color:${c}"></div>`).join("") || "N/A"}
        </div>
        <div class="row">Rating: ${product.rating?.rate || "N/A"}</div>
      </div>
      <div>
        <button class="add-to-cart">Add To Cart</button>
      </div>
    `;
    if (["electronics", "jewelery"].includes(product.category)) {
      div.querySelector(".colors")?.remove();
      div.querySelector(".sized")?.remove();
    }

    div.querySelector(".add-to-cart").addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("✅ Product added to cart!");
    });

    if (product.category === "men's clothing") mensSection.querySelector(".items").appendChild(div);
    else if (product.category === "women's clothing") womensSection.querySelector(".items").appendChild(div);
    else if (product.category === "jewelery") jewellerySection.querySelector(".items").appendChild(div);
    else if (product.category === "electronics") electronicsSection.querySelector(".items").appendChild(div);
  });
}

async function loadProducts() {
  let stored = JSON.parse(localStorage.getItem("products") || "[]");
  if (stored.length > 0) {
    allProducts = stored;
    products = stored;
    renderProducts(products);
  } else {
    try {
      let fetched = await (await fetch("https://fakestoreapi.com/products")).json();
      let newProducts = fetched.map(item => {
        item.colors = getRandomItems(colors);
        item.sizes = getRandomItems(sizes);
        return item;
      });
      allProducts = newProducts;
      products = newProducts;
      localStorage.setItem("products", JSON.stringify(newProducts));
      renderProducts(products);
    } catch (e) {
      console.error(e);
    }
  }
}
loadProducts();


const filterButtons = document.querySelectorAll(".filters .filter button");
const searchInput = document.querySelector("#search");
const colorFilters = document.querySelectorAll('input[name="color"]');
const sizeFilters = document.querySelectorAll('input[name="size"]');
const priceFilters = document.querySelectorAll('input[name="prange"]');
const ratingRange = document.getElementById("rating");


filterButtons.forEach(btn => btn.addEventListener("click", () => {
  filterButtons.forEach(b => b.parentElement.classList.remove("active"));
  btn.parentElement.classList.add("active");
  applyFilters();
}));


[...colorFilters, ...sizeFilters, ...priceFilters].forEach(i => i.addEventListener("change", applyFilters));
ratingRange.addEventListener("input", applyFilters);
searchInput.addEventListener("input", applyFilters);


function applyFilters() {
  let selectedColors = Array.from(colorFilters).filter(i => i.checked).map(i => i.id.replace("color-", "").toLowerCase());
  let selectedSizes = Array.from(sizeFilters).filter(i => i.checked).map(i => i.id.replace("size-", "").toUpperCase());
  let selectedPrices = Array.from(priceFilters).filter(i => i.checked).map(i => i.id.replace("prange-", ""));
  let minRating = Number(ratingRange.value);

  let categoryActive = document.querySelector(".filter.active button").innerText.toLowerCase();
  let searchQuery = searchInput.value.toLowerCase();

  let filtered = allProducts.filter(p => {
    let catMatch = categoryActive === "all" ||
      (categoryActive === "mens" && p.category === "men's clothing") ||
      (categoryActive === "womens" && p.category === "women's clothing") ||
      (categoryActive === "jewellery" && p.category === "jewelery") ||
      (categoryActive === "electronics" && p.category === "electronics");

    let searchMatch = !searchQuery || p.title.toLowerCase().includes(searchQuery) || p.description.toLowerCase().includes(searchQuery);
    let colorMatch = selectedColors.length ? p.colors?.some(c => selectedColors.includes(c.toLowerCase())) : true;
    let sizeMatch = selectedSizes.length ? p.sizes?.some(s => selectedSizes.includes(s.toUpperCase())) : true;
    let priceMatch = selectedPrices.length ? selectedPrices.some(r => {
      if (r === "0-25") return p.price >= 0 && p.price <= 25;
      if (r === "25-50") return p.price > 25 && p.price <= 50;
      if (r === "50-100") return p.price > 50 && p.price <= 100;
      if (r === "100-on") return p.price > 100;
      return false;
    }) : true;
    let ratingMatch = (p.rating?.rate || 0) >= minRating;

    return catMatch && searchMatch && colorMatch && sizeMatch && priceMatch && ratingMatch;
  });

  products = filtered;
  renderProducts(products);
}


