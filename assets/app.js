var PRODUCTS = [
  {id:"boucle", name:"Cream Boucle Armchair", price:899, cat:"Armchairs", rating:5, reviews:214, img:"assets/img-04.jpg", alt:"Cream boucle armchair beside a window in a sunlit living room"},
  {id:"lamp", name:"Linen Table Lamp", price:149, cat:"Lighting", rating:5, reviews:167, img:"assets/img-05.jpg", alt:"Linen table lamp with a conical shade glowing warmly"},
  {id:"oak", name:"Oak Dining Table", price:1299, cat:"Tables", rating:5, reviews:98, img:"assets/img-06.jpg", alt:"Light oak dining table with matching chairs in a bright room"},
  {id:"sofa", name:"Wool Sofa", price:1899, cat:"Sofas", rating:5, reviews:143, img:"assets/img-07.jpg", alt:"Pale wool three-seat sofa in a minimalist living room"},
  {id:"rattan", name:"Rattan Lounge Chair", price:649, cat:"Armchairs", rating:4, reviews:76, img:"assets/img-08.jpg", alt:"Woven rattan lounge chair on a round jute rug"},
  {id:"vase", name:"Ceramic Vase Set", price:89, cat:"Decor", rating:5, reviews:231, img:"assets/img-09.jpg", alt:"Set of handmade beige ceramic vases in sculptural shapes"},
  {id:"throw", name:"Sheepskin Throw", price:129, cat:"Decor", rating:5, reviews:189, img:"assets/img-10.jpg", alt:"Fluffy white sheepskin throw draped over a sofa arm"},
  {id:"walnut", name:"Walnut Coffee Table", price:549, cat:"Tables", rating:4, reviews:64, img:"assets/img-11.jpg", alt:"Dark walnut coffee table styled with a ceramic vase and books"}
];
var CATEGORIES = [
  {name:"Sofas", note:"Deep seats, soft wool", img:"assets/img-07.jpg", alt:"Pale sofa in a bright Scandinavian living room"},
  {name:"Armchairs", note:"Boucle and rattan", img:"assets/img-04.jpg", alt:"Cream boucle armchair by a window"},
  {name:"Lighting", note:"Warm, low light", img:"assets/img-05.jpg", alt:"Linen table lamp glowing softly"},
  {name:"Tables", note:"Oak and walnut", img:"assets/img-06.jpg", alt:"Oak dining table with wooden chairs"},
  {name:"Decor", note:"Ceramic and sheepskin", img:"assets/img-09.jpg", alt:"Handmade ceramic vases in neutral tones"}
];

var cart = {};        // id -> qty
var wishlist = {};    // id -> true
var activeFilter = "All";
var searchTerm = "";

function money(n){ return "$" + n.toLocaleString("en-US"); }
function byId(id){ for (var i=0;i<PRODUCTS.length;i++) if (PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
function stars(r){
  var s = "";
  for (var i=1;i<=5;i++) s += i<=r ? "★" : '<span class="dim">★</span>';
  return s;
}

/* Categories */
var catGrid = document.getElementById("catGrid");
CATEGORIES.forEach(function(c){
  var b = document.createElement("button");
  b.className = "cat-card"; b.type = "button"; b.dataset.cat = c.name;
  b.setAttribute("aria-label", "Filter by " + c.name);
  b.innerHTML = '<img src="'+c.img+'" alt="'+c.alt+'" loading="lazy">' +
    '<span class="cat-label"><strong>'+c.name+'</strong><span>'+c.note+'</span></span>';
  b.addEventListener("click", function(){
    setFilter(activeFilter === c.name ? "All" : c.name);
    document.getElementById("shop").scrollIntoView({behavior:"smooth"});
  });
  catGrid.appendChild(b);
});

/* Filter pills */
var filterRow = document.getElementById("filterRow");
["All"].concat(CATEGORIES.map(function(c){return c.name;})).forEach(function(name){
  var b = document.createElement("button");
  b.className = "filter-btn"; b.type = "button"; b.textContent = name; b.dataset.cat = name;
  b.addEventListener("click", function(){ setFilter(name); });
  filterRow.appendChild(b);
});

function setFilter(name){
  activeFilter = name;
  renderProducts();
  var pills = filterRow.querySelectorAll(".filter-btn");
  pills.forEach(function(p){ p.classList.toggle("active", p.dataset.cat === name); });
  catGrid.querySelectorAll(".cat-card").forEach(function(c){
    c.classList.toggle("active", c.dataset.cat === name);
  });
}

/* Products */
var grid = document.getElementById("productGrid");
function renderProducts(){
  var list = PRODUCTS.filter(function(p){
    var okCat = activeFilter === "All" || p.cat === activeFilter;
    var okSearch = !searchTerm || (p.name + " " + p.cat).toLowerCase().indexOf(searchTerm) !== -1;
    return okCat && okSearch;
  });
  document.getElementById("shopCount").textContent =
    list.length === PRODUCTS.length && !searchTerm
      ? "Showing all " + PRODUCTS.length + " pieces"
      : "Showing " + list.length + (list.length === 1 ? " piece" : " pieces") +
        (activeFilter !== "All" ? " in " + activeFilter : "") +
        (searchTerm ? ' matching "' + searchTerm + '"' : "");
  if (!list.length){
    grid.innerHTML = '<p class="empty-msg">Nothing matches that yet. Try another category or search.</p>';
    return;
  }
  grid.innerHTML = list.map(function(p){
    return '<article class="product">' +
      '<div class="ph"><img src="'+p.img+'" alt="'+p.alt+'" loading="lazy">' +
      '<button class="wish'+(wishlist[p.id]?" on":"")+'" data-wish="'+p.id+'" aria-label="Add '+p.name+' to wishlist">' +
      '<svg viewBox="0 0 24 24"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.5 5 8 5c1.6 0 3.1.8 4 2.1C12.9 5.8 14.4 5 16 5c2.5 0 4.5 2 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/></svg></button></div>' +
      '<div class="body"><span class="cat">'+p.cat+'</span><h3>'+p.name+'</h3>' +
      '<div class="stars" aria-label="Rated '+p.rating+' out of 5">'+stars(p.rating)+'<small>('+p.reviews+')</small></div>' +
      '<div class="row"><span class="price">'+money(p.price)+'</span>' +
      '<button class="add-btn" data-add="'+p.id+'">Add to Cart</button></div></div></article>';
  }).join("");
}
grid.addEventListener("click", function(e){
  var add = e.target.closest("[data-add]");
  var wish = e.target.closest("[data-wish]");
  if (add) addToCart(add.dataset.add);
  if (wish){
    var id = wish.dataset.wish;
    if (wishlist[id]) delete wishlist[id]; else wishlist[id] = true;
    wish.classList.toggle("on", !!wishlist[id]);
    updateBadges();
    showToast(wishlist[id] ? "Saved to wishlist" : "Removed from wishlist");
  }
});

/* Cart */
var drawer = document.getElementById("drawer");
var overlay = document.getElementById("overlay");
function cartCount(){ var n=0; for (var k in cart) n+=cart[k]; return n; }
function cartSubtotal(){ var t=0; for (var k in cart) t+=byId(k).price*cart[k]; return t; }

function updateBadges(){
  var n = cartCount(), badge = document.getElementById("cartBadge");
  badge.textContent = n; badge.hidden = n === 0;
  var w = Object.keys(wishlist).length, wb = document.getElementById("wishBadge");
  wb.textContent = w; wb.hidden = w === 0;
}
function renderCart(){
  var box = document.getElementById("cartItems");
  var ids = Object.keys(cart);
  document.getElementById("drawerCount").textContent =
    cartCount() ? "(" + cartCount() + (cartCount()===1?" item)":" items)") : "";
  if (!ids.length){
    box.innerHTML = '<div class="cart-empty"><span class="big">Your cart is empty</span>Beautiful rooms start with one good piece.</div>';
  } else {
    box.innerHTML = ids.map(function(id){
      var p = byId(id), q = cart[id];
      return '<div class="cart-item"><img src="'+p.img+'" alt="'+p.alt+'">' +
        '<div class="info"><h4>'+p.name+'</h4><span class="unit">'+money(p.price)+' each</span>' +
        '<div class="qty-row"><span class="qty">' +
        '<button data-dec="'+id+'" aria-label="Decrease quantity">−</button><span>'+q+'</span>' +
        '<button data-inc="'+id+'" aria-label="Increase quantity">+</button></span>' +
        '<button class="remove" data-remove="'+id+'">Remove</button></div></div>' +
        '<span class="line-total">'+money(p.price*q)+'</span></div>';
    }).join("");
  }
  var sub = cartSubtotal();
  var ship = sub === 0 ? 0 : (sub >= 500 ? 0 : 49);
  document.getElementById("subTotal").textContent = money(sub);
  document.getElementById("shipCost").textContent = sub === 0 ? "—" : (ship === 0 ? "Free" : money(ship));
  document.getElementById("grandTotal").textContent = money(sub + ship);
  document.getElementById("checkoutBtn").disabled = sub === 0;
  document.getElementById("shipBar").style.width = Math.min(100, sub/500*100) + "%";
  document.getElementById("shipNote").textContent =
    sub === 0 ? "Free delivery on orders over $500." :
    sub >= 500 ? "Your order qualifies for free delivery." :
    "Add " + money(500 - sub) + " more for free delivery.";
  updateBadges();
}
document.getElementById("cartItems").addEventListener("click", function(e){
  var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
  if (inc) cart[inc.dataset.inc]++;
  if (dec){ var id = dec.dataset.dec; cart[id]--; if (cart[id] <= 0) delete cart[id]; }
  if (rem) delete cart[rem.dataset.remove];
  if (inc || dec || rem) renderCart();
});
function openCart(){
  drawer.classList.add("open"); overlay.classList.add("open");
  drawer.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeCart(){
  drawer.classList.remove("open"); overlay.classList.remove("open");
  drawer.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeDrawer").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeCart(); });

var toastTimer = null;
function showToast(msg){
  var t = document.getElementById("toast");
  t.innerHTML = "<b>✓</b> " + msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2400);
}
function addToCart(id){
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  showToast("Added to cart");
  setTimeout(openCart, 450);
}
document.getElementById("checkoutBtn").addEventListener("click", function(){
  showToast("Checkout is a demo in this concept store");
});
document.getElementById("wishBtn").addEventListener("click", function(){
  var w = Object.keys(wishlist).length;
  showToast(w ? w + (w===1?" piece":" pieces") + " in your wishlist" : "Your wishlist is empty");
});

/* Search */
var searchBar = document.getElementById("searchBar");
var searchInput = document.getElementById("searchInput");
document.getElementById("searchBtn").addEventListener("click", function(){
  searchBar.classList.toggle("open");
  if (searchBar.classList.contains("open")) searchInput.focus();
});
searchInput.addEventListener("input", function(){
  searchTerm = searchInput.value.trim().toLowerCase();
  renderProducts();
  if (searchTerm) document.getElementById("shop").scrollIntoView({behavior:"smooth"});
});

/* Mobile nav */
var burger = document.getElementById("burger"), mobileNav = document.getElementById("mobileNav");
burger.addEventListener("click", function(){
  var open = mobileNav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
});
mobileNav.addEventListener("click", function(e){
  if (e.target.tagName === "A"){ mobileNav.classList.remove("open"); burger.setAttribute("aria-expanded","false"); }
});

/* Newsletter */
document.getElementById("newsForm").addEventListener("submit", function(e){
  e.preventDefault();
  var email = document.getElementById("newsEmail").value.trim();
  document.getElementById("newsMsg").textContent =
    "Welcome to The Sunday Letter, " + email + ". Your 10% code is on its way.";
  e.target.reset();
});

setFilter("All");
renderCart();
