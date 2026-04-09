let userBehavior = { clickedCategory: null };

let products = [

{ id:1, name:"iPhone 14", category:"Electronics", price:79999, image:"https://images.unsplash.com/photo-1663499482523-1c0f3a7f6ed6?w=400" },
{ id:2, name:"Samsung Galaxy", category:"Electronics", price:69999, image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400" },
{ id:3, name:"Laptop", category:"Electronics", price:55999, image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400" },
{ id:4, name:"Headphones", category:"Electronics", price:4999, image:"https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=400" },
{ id:5, name:"Smart Watch", category:"Electronics", price:12999, image:"https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400" },

{ id:6, name:"Men T-Shirt", category:"Fashion", price:499, image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
{ id:7, name:"Jeans", category:"Fashion", price:1499, image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400" },
{ id:8, name:"Sneakers", category:"Fashion", price:2499, image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
{ id:9, name:"Jacket", category:"Fashion", price:1999, image:"https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400" },

{ id:10, name:"Sofa", category:"Home", price:25999, image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400" },
{ id:11, name:"Dining Table", category:"Home", price:15999, image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400" },
{ id:12, name:"Bed", category:"Home", price:19999, image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400" },
{ id:13, name:"Lamp", category:"Home", price:999, image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400" },

{ id:14, name:"Football", category:"Sports", price:599, image:"https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400" },
{ id:15, name:"Cricket Bat", category:"Sports", price:1499, image:"https://images.unsplash.com/photo-1593766788306-28561086694f?w=400" },
{ id:16, name:"Basketball", category:"Sports", price:899, image:"https://images.unsplash.com/photo-1519861531473-9200262188bf?w=400" }

];

// create 50+ products
products = [...products, ...products, ...products];


// DISPLAY PRODUCTS (Premium UI)
function displayProducts(list){
let html="";

list.forEach(p=>{
html+=`
<div class="card" onclick="trackClick('${p.category}')">

<div class="badge">10% OFF</div>

<img src="${p.image}">

<h4>${p.name}</h4>

<div class="rating">⭐ 4.5</div>

<p class="price">₹${dynamicPrice(p)}</p>

<button class="buy">View Product</button>

</div>
`;
});

document.getElementById("products").innerHTML = html;
}


// TRACK USER CLICK
function trackClick(category){
userBehavior.clickedCategory = category;
showRecommendations();
showCrossSell();
}


// RECOMMENDATIONS
function showRecommendations(){

let rec = products
.filter(p=>p.category===userBehavior.clickedCategory)
.slice(0,8);

document.getElementById("reason").innerText =
"Recommended because you viewed " + userBehavior.clickedCategory;

let html="";

rec.forEach(p=>{
html+=`
<div class="card">

<div class="badge">Recommended</div>

<img src="${p.image}">

<h4>${p.name}</h4>

<div class="rating">⭐ 4.6</div>

<p class="price">₹${dynamicPrice(p)}</p>

</div>
`;
});

document.getElementById("recommendations").innerHTML = html;

}


// CROSS SELL
function showCrossSell(){

let cross = products
.filter(p=>p.category!==userBehavior.clickedCategory)
.slice(0,8);

let html="";

cross.forEach(p=>{
html+=`
<div class="card">

<div class="badge">Popular</div>

<img src="${p.image}">

<h4>${p.name}</h4>

<div class="rating">⭐ 4.3</div>

<p class="price">₹${dynamicPrice(p)}</p>

</div>
`;
});

document.getElementById("crossSell").innerHTML = html;

}


// CATEGORY FILTER
function filterCategory(cat){

if(cat==="All"){
displayProducts(products);
return;
}

displayProducts(products.filter(p=>p.category===cat));
}


// SEARCH
function searchProducts(){

let val = document
.getElementById("search")
.value
.toLowerCase();

displayProducts(
products.filter(p =>
p.name.toLowerCase().includes(val)
)
);

}


// DYNAMIC PRICING
function dynamicPrice(product){

if(userBehavior.clickedCategory === product.category){
return Math.round(product.price * 0.9);
}

return product.price;
}


// INIT LOAD
displayProducts(products);