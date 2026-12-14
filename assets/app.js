/* Benign concept store demo.
   Catalogue, product pages (hash route #product/<id>), variants, a cart that
   persists in localStorage, and a multi-step demo checkout (#checkout).
   No payment is taken, no order is submitted anywhere, nothing is shipped. */

var PRODUCTS = [
  {id:"boucle", name:"Cream Boucle Armchair", price:899, cat:"Armchairs", img:"assets/img-04.jpg",
   alt:"Cream boucle armchair beside a window in a sunlit living room",
   material:"Boucle upholstery", dimensions:"W 78 x D 82 x H 76 cm",
   desc:"A low, rounded armchair in looped boucle fabric. The wide seat and soft back make it a reading chair first, and the pale fabric keeps a corner feeling light.",
   variantLabel:"Fabric",
   variants:[{id:"cream", label:"Cream boucle", swatch:"#EFE6D8"},{id:"oat", label:"Oat boucle", swatch:"#D9C6A5"},{id:"sage", label:"Sage boucle", swatch:"#A8B09A"}]},
  {id:"lamp", name:"Linen Table Lamp", price:149, cat:"Lighting", img:"assets/img-05.jpg",
   alt:"Linen table lamp with a conical shade glowing warmly",
   material:"Linen shade", dimensions:"Shade W 32 cm, H 48 cm",
   desc:"A table lamp with a conical linen shade that softens the light rather than throwing it across the room. Suited to a side table, desk or bedside.",
   variantLabel:"Shade",
   variants:[{id:"natural", label:"Natural linen", swatch:"#E4D7BE"},{id:"white", label:"White linen", swatch:"#F6F1E7"},{id:"charcoal", label:"Charcoal linen", swatch:"#4A4741"}]},
  {id:"oak", name:"Oak Dining Table", price:1299, cat:"Tables", img:"assets/img-06.jpg",
   alt:"Light oak dining table with matching chairs in a bright room",
   material:"Oak", dimensions:"L 180 x W 90 x H 75 cm",
   desc:"A plain, sturdy dining table in oak with room for everyday meals and longer evenings. The finish options change the tone, not the shape.",
   variantLabel:"Finish",
   variants:[{id:"natural", label:"Natural oak", swatch:"#C49A6C"},{id:"smoked", label:"Smoked oak", swatch:"#8A6A4A"},{id:"whitewash", label:"Whitewash oak", swatch:"#E8DCC8"}]},
  {id:"sofa", name:"Wool Sofa", price:1899, cat:"Sofas", img:"assets/img-07.jpg",
   alt:"Pale wool three-seat sofa in a minimalist living room",
   material:"Wool upholstery", dimensions:"W 210 x D 92 x H 84 cm",
   desc:"A three-seat sofa in wool with deep seats and a low back. Pale colours keep it quiet in the room, the forest option makes it the anchor piece.",
   variantLabel:"Fabric",
   variants:[{id:"oat", label:"Oat wool", swatch:"#DCC9A8"},{id:"stone", label:"Stone wool", swatch:"#B4AB9C"},{id:"forest", label:"Forest wool", swatch:"#43584A"}]},
  {id:"rattan", name:"Rattan Lounge Chair", price:649, cat:"Armchairs", img:"assets/img-08.jpg",
   alt:"Woven rattan lounge chair on a round jute rug",
   material:"Woven rattan", dimensions:"W 72 x D 80 x H 78 cm",
   desc:"A woven rattan lounge chair with a relaxed, open weave. Light enough to move between rooms and warm in tone against pale walls.",
   variantLabel:"Finish",
   variants:[{id:"natural", label:"Natural rattan", swatch:"#C8A06B"},{id:"honey", label:"Honey rattan", swatch:"#A97B45"},{id:"black", label:"Black rattan", swatch:"#33302B"}]},
  {id:"vase", name:"Ceramic Vase Set", price:89, cat:"Decor", img:"assets/img-09.jpg",
   alt:"Set of handmade beige ceramic vases in sculptural shapes",
   material:"Ceramic", dimensions:"Heights 18 to 28 cm",
   desc:"A set of ceramic vases in sculptural shapes, made to hold a few stems or to sit empty on a shelf. Each glaze changes how the set reads in a room.",
   variantLabel:"Glaze",
   variants:[{id:"sand", label:"Sand glaze", swatch:"#DCC7A6"},{id:"clay", label:"Clay glaze", swatch:"#B07B5E"},{id:"charcoal", label:"Charcoal glaze", swatch:"#4A4741"}]},
  {id:"throw", name:"Sheepskin Throw", price:129, cat:"Decor", img:"assets/img-10.jpg",
   alt:"Fluffy white sheepskin throw draped over a sofa arm",
   material:"Sheepskin", dimensions:"Approx. 90 x 60 cm",
   desc:"A sheepskin throw for the arm of a sofa or the back of a chair. It adds warmth and texture without adding another pattern to the room.",
   variantLabel:"Colour",
   variants:[{id:"ivory", label:"Ivory", swatch:"#F2EAD9"},{id:"grey", label:"Grey", swatch:"#A9A49A"},{id:"camel", label:"Camel", swatch:"#BE9264"}]},
  {id:"walnut", name:"Walnut Coffee Table", price:549, cat:"Tables", img:"assets/img-11.jpg",
   alt:"Dark walnut coffee table styled with a ceramic vase and books",
   material:"Walnut", dimensions:"L 110 x W 60 x H 40 cm",
   desc:"A low coffee table in walnut, sized for books, a vase and cups without crowding the sofa. The darker finishes suit rooms with pale upholstery.",
   variantLabel:"Finish",
   variants:[{id:"natural", label:"Natural walnut", swatch:"#7C5A3E"},{id:"dark", label:"Dark walnut", swatch:"#4E3826"},{id:"oiled", label:"Oiled walnut", swatch:"#966F47"}]}
];
var CATEGORIES = [
  {name:"Sofas", note:"Deep seats, soft wool", img:"assets/img-07.jpg", alt:"Pale sofa in a bright Scandinavian living room"},
  {name:"Armchairs", note:"Boucle and rattan", img:"assets/img-04.jpg", alt:"Cream boucle armchair by a window"},
  {name:"Lighting", note:"Warm, low light", img:"assets/img-05.jpg", alt:"Linen table lamp glowing softly"},
  {name:"Tables", note:"Oak and walnut", img:"assets/img-06.jpg", alt:"Oak dining table with wooden chairs"},
  {name:"Decor", note:"Ceramic and sheepskin", img:"assets/img-09.jpg", alt:"Handmade ceramic vases in neutral tones"}
];
var DELIVERY_METHODS = [
  {id:"standard", label:"Standard delivery", note:"Shown as 3 to 5 working days in this demo. Free on demo orders over $500."},
  {id:"express", label:"Express delivery", note:"Shown as the next working day in this demo."},
  {id:"collection", label:"Collection", note:"Shown as collection from the studio in this demo."}
];
var CART_STORAGE_KEY = "benign-cart-v1";

/* Pure helpers (also exercised by a node harness) */
function byId(id){ for (var i=0;i<PRODUCTS.length;i++) if (PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
function variantById(product, variantId){
  if (!product) return null;
  for (var i=0;i<product.variants.length;i++) if (product.variants[i].id===variantId) return product.variants[i];
  return null;
}
function cartKey(id, variantId){ return id + "::" + variantId; }
function deliveryCost(methodId, subtotal){
  if (subtotal <= 0) return 0;
  if (methodId === "express") return 79;
  if (methodId === "collection") return 0;
  return subtotal >= 500 ? 0 : 49;
}
function parseStoredCart(raw){
  var lines = [];
  if (!raw) return lines;
  var data;
  try { data = JSON.parse(raw); } catch (e) { return lines; }
  if (!Array.isArray(data)) return lines;
  data.forEach(function(entry){
    if (!entry || typeof entry !== "object") return;
    var product = byId(entry.id);
    if (!product) return;
    var variant = variantById(product, entry.variant) || product.variants[0];
    var qty = Math.floor(Number(entry.qty));
    if (!isFinite(qty) || qty < 1) return;
    qty = Math.min(qty, 99);
    var key = cartKey(product.id, variant.id);
    for (var i=0;i<lines.length;i++){
      if (lines[i].key === key){ lines[i].qty = Math.min(99, lines[i].qty + qty); return; }
    }
    lines.push({key:key, id:product.id, variant:variant.id, qty:qty});
  });
  return lines;
}
function addLine(lines, id, variantId, qty){
  var product = byId(id);
  if (!product) return lines;
  var variant = variantById(product, variantId) || product.variants[0];
  var key = cartKey(product.id, variant.id);
  qty = Math.max(1, Math.min(99, Math.floor(Number(qty)) || 1));
  for (var i=0;i<lines.length;i++){
    if (lines[i].key === key){ lines[i].qty = Math.min(99, lines[i].qty + qty); return lines; }
  }
  lines.push({key:key, id:product.id, variant:variant.id, qty:qty});
  return lines;
}
function cartTotals(lines, methodId){
  var count = 0, subtotal = 0;
  lines.forEach(function(line){
    var product = byId(line.id);
    if (!product) return;
    count += line.qty;
    subtotal += product.price * line.qty;
  });
  var delivery = deliveryCost(methodId || "standard", subtotal);
  return {count:count, subtotal:subtotal, delivery:delivery, total:subtotal + delivery};
}
function validateDetails(d){
  var errors = {};
  d = d || {};
  if (!d.fullName || d.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) errors.email = "Enter a valid email address.";
  if (d.phone && d.phone.replace(/[^0-9]/g,"").length < 7) errors.phone = "That phone number looks too short, or leave it blank.";
  if (!d.address || d.address.trim().length < 5) errors.address = "Enter the street address for delivery.";
  if (!d.city || d.city.trim().length < 2) errors.city = "Enter the city.";
  if (!d.postcode || d.postcode.trim().length < 3) errors.postcode = "Enter the postcode or ZIP code.";
  if (!d.country || d.country.trim().length < 2) errors.country = "Enter the country.";
  return errors;
}

if (typeof module !== "undefined" && module.exports){
  module.exports = {PRODUCTS:PRODUCTS, parseStoredCart:parseStoredCart, addLine:addLine,
    cartTotals:cartTotals, deliveryCost:deliveryCost, validateDetails:validateDetails, cartKey:cartKey};
}

if (typeof document !== "undefined") (function init(){
"use strict";

var cart = loadCart();   // [{key, id, variant, qty}]
var wishlist = {};       // id -> true
var activeFilter = "All";
var searchTerm = "";
var detail = {id:null, variant:null, qty:1};
var checkout = {step:1, details:{}, method:"standard", errors:{}, order:null};

function money(n){ return "$" + n.toLocaleString("en-US"); }
function esc(s){
  return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}
function loadCart(){
  try { return parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY)); }
  catch (e) { return []; }
}
function saveCart(){
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.map(function(l){
      return {id:l.id, variant:l.variant, qty:l.qty};
    })));
  } catch (e) { /* storage unavailable: cart still works for this visit */ }
}
function lineLabel(line){
  var product = byId(line.id);
  var variant = variantById(product, line.variant);
  return product.name + (variant ? ", " + variant.label : "");
}

/* ---------- Views and hash routing ---------- */
var homeView = document.getElementById("homeView");
var productView = document.getElementById("productView");
var checkoutView = document.getElementById("checkoutView");

function showView(name){
  homeView.hidden = name !== "home";
  productView.hidden = name !== "product";
  checkoutView.hidden = name !== "checkout";
}
function route(){
  var hash = window.location.hash || "";
  var productMatch = hash.match(/^#product\/([a-z0-9-]+)$/i);
  if (productMatch){
    showView("product");
    renderProductDetail(productMatch[1]);
    window.scrollTo(0, 0);
    return;
  }
  if (hash === "#checkout"){
    showView("checkout");
    renderCheckout();
    window.scrollTo(0, 0);
    return;
  }
  showView("home");
  if (hash && hash !== "#top"){
    var target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
  } else if (hash === "#top"){
    window.scrollTo(0, 0);
  }
}
window.addEventListener("hashchange", route);

/* Footer shop links filter the catalogue; care links land on the right note */
document.querySelectorAll("[data-shop-cat]").forEach(function(link){
  link.addEventListener("click", function(){
    setFilter(link.dataset.shopCat);
    if (window.location.hash === "#shop") route();
  });
});
document.querySelectorAll("[data-care]").forEach(function(link){
  link.addEventListener("click", function(e){
    e.preventDefault();
    showView("home");
    if (window.location.hash !== "#care") history.pushState(null, "", "#care");
    var target = document.getElementById(link.dataset.care);
    if (target) target.scrollIntoView({behavior:"smooth", block:"start"});
  });
});

/* ---------- Categories and filters ---------- */
var catGrid = document.getElementById("catGrid");
CATEGORIES.forEach(function(c){
  var b = document.createElement("button");
  b.className = "cat-card"; b.type = "button"; b.dataset.cat = c.name;
  b.setAttribute("aria-label", "Filter by " + c.name);
  b.innerHTML = '<img src="'+c.img+'" alt="'+esc(c.alt)+'" loading="lazy">' +
    '<span class="cat-label"><strong>'+esc(c.name)+'</strong><span>'+esc(c.note)+'</span></span>';
  b.addEventListener("click", function(){
    setFilter(activeFilter === c.name ? "All" : c.name);
    document.getElementById("shop").scrollIntoView({behavior:"smooth"});
  });
  catGrid.appendChild(b);
});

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
  filterRow.querySelectorAll(".filter-btn").forEach(function(p){
    p.classList.toggle("active", p.dataset.cat === name);
  });
  catGrid.querySelectorAll(".cat-card").forEach(function(c){
    c.classList.toggle("active", c.dataset.cat === name);
  });
}

/* ---------- Catalogue ---------- */
var grid = document.getElementById("productGrid");
function renderProducts(){
  var list = PRODUCTS.filter(function(p){
    var okCat = activeFilter === "All" || p.cat === activeFilter;
    var okSearch = !searchTerm || (p.name + " " + p.cat + " " + p.material).toLowerCase().indexOf(searchTerm) !== -1;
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
      '<div class="ph"><a href="#product/'+p.id+'" aria-label="View '+esc(p.name)+'">' +
      '<img src="'+p.img+'" alt="'+esc(p.alt)+'" loading="lazy"></a>' +
      '<button class="wish'+(wishlist[p.id]?" on":"")+'" data-wish="'+p.id+'" aria-label="Save '+esc(p.name)+' to wishlist">' +
      '<svg viewBox="0 0 24 24"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.5 5 8 5c1.6 0 3.1.8 4 2.1C12.9 5.8 14.4 5 16 5c2.5 0 4.5 2 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/></svg></button></div>' +
      '<div class="body"><span class="cat">'+esc(p.cat)+'</span>' +
      '<h3><a href="#product/'+p.id+'">'+esc(p.name)+'</a></h3>' +
      '<p class="material-line">'+esc(p.material)+' · '+p.variants.length+' '+esc(p.variantLabel.toLowerCase())+' options</p>' +
      '<div class="row"><span class="price">'+money(p.price)+'</span>' +
      '<span class="card-actions"><a class="view-btn" href="#product/'+p.id+'">View piece</a>' +
      '<button class="add-btn" data-add="'+p.id+'">Add</button></span></div></div></article>';
  }).join("");
}
grid.addEventListener("click", function(e){
  var add = e.target.closest("[data-add]");
  var wish = e.target.closest("[data-wish]");
  if (add){
    var product = byId(add.dataset.add);
    addToCart(product.id, product.variants[0].id, 1);
  }
  if (wish) toggleWish(wish.dataset.wish);
});
function toggleWish(id){
  if (wishlist[id]) delete wishlist[id]; else wishlist[id] = true;
  updateBadges();
  renderProducts();
  if (detail.id === id && !productView.hidden) renderProductDetail(id, true);
  showToast(wishlist[id] ? "Saved to wishlist" : "Removed from wishlist");
}

/* ---------- Product detail ---------- */
var productDetail = document.getElementById("productDetail");
function renderProductDetail(id, keepState){
  var product = byId(id);
  if (!product){
    productDetail.innerHTML = '<p class="back-row"><a class="back-link" href="#shop">Back to the shop</a></p>' +
      '<div class="empty-msg"><h2>That piece is not in the catalogue</h2>' +
      '<p>The link may be old. The current pieces are all in the shop.</p></div>';
    return;
  }
  if (!keepState || detail.id !== id){
    detail = {id:id, variant:product.variants[0].id, qty:1};
  }
  var variant = variantById(product, detail.variant) || product.variants[0];
  var others = PRODUCTS.filter(function(p){ return p.id !== id; }).slice(0, 3);
  productDetail.innerHTML =
    '<p class="back-row"><a class="back-link" href="#shop">Back to the shop</a></p>' +
    '<div class="detail-grid">' +
      '<figure class="detail-img"><img src="'+product.img+'" alt="'+esc(product.alt)+'"></figure>' +
      '<div class="detail-copy">' +
        '<p class="eyebrow">'+esc(product.cat)+'</p>' +
        '<h2 tabindex="-1" id="detailTitle">'+esc(product.name)+'</h2>' +
        '<p class="detail-price">'+money(product.price)+'</p>' +
        '<p class="detail-desc">'+esc(product.desc)+'</p>' +
        '<dl class="spec-list">' +
          '<div><dt>Material</dt><dd>'+esc(product.material)+'</dd></div>' +
          '<div><dt>Dimensions</dt><dd>'+esc(product.dimensions)+'</dd></div>' +
          '<div><dt>'+esc(product.variantLabel)+'</dt><dd>'+esc(variant.label)+'</dd></div>' +
        '</dl>' +
        '<fieldset class="variant-field"><legend>Choose a '+esc(product.variantLabel.toLowerCase())+'</legend>' +
        '<div class="variant-row">' +
        product.variants.map(function(v){
          var selected = v.id === variant.id;
          return '<button type="button" class="variant-btn'+(selected?" selected":"")+'" data-variant="'+v.id+'" ' +
            'aria-pressed="'+selected+'"><span class="swatch" style="background:'+v.swatch+'"></span>'+esc(v.label)+'</button>';
        }).join("") +
        '</div><p class="variant-note">Every '+esc(product.variantLabel.toLowerCase())+' option is the same price in this demo.</p></fieldset>' +
        '<div class="detail-actions">' +
          '<span class="qty qty-large"><button type="button" data-qty-dec aria-label="Decrease quantity">−</button>' +
          '<span aria-live="polite">'+detail.qty+'</span>' +
          '<button type="button" data-qty-inc aria-label="Increase quantity">+</button></span>' +
          '<button type="button" class="btn btn-solid detail-add" data-detail-add>Add to cart</button>' +
          '<button type="button" class="btn btn-outline detail-wish'+(wishlist[id]?" on":"")+'" data-detail-wish>' +
            (wishlist[id] ? "Saved to wishlist" : "Save to wishlist") + '</button>' +
        '</div>' +
        '<p class="demo-note">Concept store demo. Adding this piece to the cart does not reserve stock, and the demo checkout takes no payment.</p>' +
      '</div>' +
    '</div>' +
    '<div class="detail-more"><h3>More from the catalogue</h3><div class="more-row">' +
    others.map(function(p){
      return '<a class="more-card" href="#product/'+p.id+'"><img src="'+p.img+'" alt="'+esc(p.alt)+'" loading="lazy">' +
        '<span><strong>'+esc(p.name)+'</strong><small>'+esc(p.material)+' · '+money(p.price)+'</small></span></a>';
    }).join("") +
    '</div></div>';
}
productDetail.addEventListener("click", function(e){
  var variantBtn = e.target.closest("[data-variant]");
  if (variantBtn){
    detail.variant = variantBtn.dataset.variant;
    renderProductDetail(detail.id, true);
    return;
  }
  if (e.target.closest("[data-qty-inc]")){
    detail.qty = Math.min(99, detail.qty + 1);
    renderProductDetail(detail.id, true);
    return;
  }
  if (e.target.closest("[data-qty-dec]")){
    detail.qty = Math.max(1, detail.qty - 1);
    renderProductDetail(detail.id, true);
    return;
  }
  if (e.target.closest("[data-detail-add]")){
    addToCart(detail.id, detail.variant, detail.qty);
    return;
  }
  if (e.target.closest("[data-detail-wish]")) toggleWish(detail.id);
});

/* ---------- Cart ---------- */
var drawer = document.getElementById("drawer");
var overlay = document.getElementById("overlay");

function updateBadges(){
  var n = cartTotals(cart).count, badge = document.getElementById("cartBadge");
  badge.textContent = n; badge.hidden = n === 0;
  var w = Object.keys(wishlist).length, wb = document.getElementById("wishBadge");
  wb.textContent = w; wb.hidden = w === 0;
}
function renderCart(){
  saveCart();
  var box = document.getElementById("cartItems");
  var totals = cartTotals(cart, "standard");
  document.getElementById("drawerCount").textContent =
    totals.count ? "(" + totals.count + (totals.count===1?" item)":" items)") : "";
  if (!cart.length){
    box.innerHTML = '<div class="cart-empty"><span class="big">Your cart is empty</span>Beautiful rooms start with one good piece.</div>';
  } else {
    box.innerHTML = cart.map(function(line){
      var product = byId(line.id);
      var variant = variantById(product, line.variant);
      return '<div class="cart-item"><a href="#product/'+product.id+'"><img src="'+product.img+'" alt="'+esc(product.alt)+'"></a>' +
        '<div class="info"><h4>'+esc(product.name)+'</h4>' +
        '<span class="variant-line">'+esc(product.variantLabel)+': '+esc(variant.label)+'</span>' +
        '<span class="unit">'+money(product.price)+' each</span>' +
        '<div class="qty-row"><span class="qty">' +
        '<button data-dec="'+esc(line.key)+'" aria-label="Decrease quantity of '+esc(lineLabel(line))+'">−</button><span>'+line.qty+'</span>' +
        '<button data-inc="'+esc(line.key)+'" aria-label="Increase quantity of '+esc(lineLabel(line))+'">+</button></span>' +
        '<button class="remove" data-remove="'+esc(line.key)+'">Remove</button></div></div>' +
        '<span class="line-total">'+money(product.price*line.qty)+'</span></div>';
    }).join("");
  }
  document.getElementById("subTotal").textContent = money(totals.subtotal);
  document.getElementById("shipCost").textContent =
    totals.subtotal === 0 ? "-" : (totals.delivery === 0 ? "Free" : money(totals.delivery));
  document.getElementById("grandTotal").textContent = money(totals.total);
  document.getElementById("checkoutBtn").disabled = totals.subtotal === 0;
  document.getElementById("shipBar").style.width = Math.min(100, totals.subtotal/500*100) + "%";
  document.getElementById("shipNote").textContent =
    totals.subtotal === 0 ? "Standard delivery is free on demo orders over $500." :
    totals.subtotal >= 500 ? "This demo order qualifies for free standard delivery." :
    "Add " + money(500 - totals.subtotal) + " more for free standard delivery in the demo.";
  updateBadges();
}
document.getElementById("cartItems").addEventListener("click", function(e){
  var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
  var key = inc ? inc.dataset.inc : dec ? dec.dataset.dec : rem ? rem.dataset.remove : null;
  if (!key) return;
  if (rem){
    cart = cart.filter(function(l){ return l.key !== key; });
  } else {
    cart.forEach(function(l){
      if (l.key !== key) return;
      l.qty += inc ? 1 : -1;
      l.qty = Math.min(99, l.qty);
    });
    cart = cart.filter(function(l){ return l.qty > 0; });
  }
  renderCart();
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
  t.innerHTML = "<b>✓</b> " + esc(msg);
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2400);
}
function addToCart(id, variantId, qty){
  cart = addLine(cart, id, variantId, qty);
  renderCart();
  var product = byId(id);
  var variant = variantById(product, variantId) || product.variants[0];
  showToast("Added " + product.name + " (" + variant.label + ") to cart");
  setTimeout(openCart, 450);
}
document.getElementById("checkoutBtn").addEventListener("click", function(){
  closeCart();
  checkout.step = checkout.order ? 4 : 1;
  if (window.location.hash === "#checkout") route();
  else window.location.hash = "#checkout";
});
document.getElementById("wishBtn").addEventListener("click", function(){
  var w = Object.keys(wishlist).length;
  showToast(w ? w + (w===1?" piece":" pieces") + " in your wishlist" : "Your wishlist is empty");
});

/* ---------- Demo checkout ---------- */
var checkoutRoot = document.getElementById("checkoutRoot");
var STEP_LABELS = ["Your details", "Delivery", "Review", "Confirmation"];

function stepsHtml(){
  return '<ol class="steps">' + STEP_LABELS.map(function(label, i){
    var n = i + 1;
    var state = n === checkout.step ? " current" : n < checkout.step ? " done" : "";
    return '<li class="step'+state+'"'+(n===checkout.step?' aria-current="step"':'')+'>' +
      '<span class="step-num">'+n+'</span><span>'+label+'</span></li>';
  }).join("") + '</ol>';
}
function checkoutHead(title, intro){
  return '<p class="back-row"><a class="back-link" href="#shop">Back to the shop</a></p>' +
    '<p class="eyebrow">Demo checkout</p><h2 tabindex="-1" id="checkoutTitle">'+title+'</h2>' +
    '<p class="checkout-intro">'+intro+'</p>' +
    '<p class="demo-banner">Concept store demo. No payment is taken, no order is sent anywhere, and nothing is shipped.</p>' +
    stepsHtml();
}
function summaryHtml(methodId){
  var totals = cartTotals(cart, methodId);
  return '<aside class="order-summary"><h3>Order summary</h3>' +
    cart.map(function(line){
      var product = byId(line.id);
      var variant = variantById(product, line.variant);
      return '<div class="summary-line"><img src="'+product.img+'" alt="">' +
        '<span><strong>'+esc(product.name)+'</strong><small>'+esc(product.variantLabel)+': '+esc(variant.label)+
        ' · Qty '+line.qty+'</small></span><span>'+money(product.price*line.qty)+'</span></div>';
    }).join("") +
    '<div class="total-row"><span>Subtotal</span><span>'+money(totals.subtotal)+'</span></div>' +
    '<div class="total-row"><span>Delivery</span><span>'+(totals.delivery===0?"Free":money(totals.delivery))+'</span></div>' +
    '<div class="total-row grand"><span>Total</span><span>'+money(totals.total)+'</span></div>' +
    '<p class="demo-note">Demo total only. There is no payment step in this concept store.</p></aside>';
}
function fieldHtml(name, label, type, autocomplete, wide){
  var value = checkout.details[name] || "";
  var error = checkout.errors[name];
  return '<div class="field'+(wide?" wide":"")+'">' +
    '<label for="co-'+name+'">'+label+'</label>' +
    '<input id="co-'+name+'" name="'+name+'" type="'+type+'" value="'+esc(value)+'"' +
    (autocomplete ? ' autocomplete="'+autocomplete+'"' : "") +
    (error ? ' aria-invalid="true" aria-describedby="err-'+name+'"' : "") + '>' +
    (error ? '<p class="field-error" id="err-'+name+'">'+esc(error)+'</p>' : "") +
    '</div>';
}
function renderCheckout(){
  if (checkout.step === 4 && checkout.order){ renderConfirmation(); return; }
  if (!cart.length){
    checkoutRoot.innerHTML = checkoutHead("Your cart is empty",
      "Add a piece from the catalogue first, then come back to try the demo checkout.") +
      '<p><a class="btn btn-solid" href="#shop">Browse the catalogue</a></p>';
    return;
  }
  if (checkout.step === 1) renderDetailsStep();
  else if (checkout.step === 2) renderDeliveryStep();
  else renderReviewStep();
}
function renderDetailsStep(){
  var errorNames = Object.keys(checkout.errors);
  checkoutRoot.innerHTML = checkoutHead("Your details",
    "Step 1 of 3. These details stay in your browser for this demo. They are not sent or stored on a server.") +
    '<div class="checkout-grid"><form id="detailsForm" novalidate>' +
    (errorNames.length
      ? '<div class="error-summary" role="alert"><strong>Please fix '+errorNames.length+
        (errorNames.length===1?" field":" fields")+' below.</strong></div>'
      : "") +
    '<div class="form-grid">' +
    fieldHtml("fullName", "Full name", "text", "name", true) +
    fieldHtml("email", "Email address", "email", "email", true) +
    fieldHtml("phone", "Phone (optional)", "tel", "tel", true) +
    fieldHtml("address", "Street address", "text", "street-address", true) +
    fieldHtml("city", "City", "text", "address-level2", false) +
    fieldHtml("postcode", "Postcode or ZIP", "text", "postal-code", false) +
    fieldHtml("country", "Country", "text", "country-name", true) +
    '</div>' +
    '<div class="checkout-actions"><a class="btn btn-outline" href="#shop">Continue shopping</a>' +
    '<button class="btn btn-solid" type="submit">Continue to delivery</button></div>' +
    '</form>' + summaryHtml(checkout.method) + '</div>';
  if (errorNames.length){
    var first = document.getElementById("co-" + errorNames[0]);
    if (first) first.focus();
  }
}
function renderDeliveryStep(){
  checkoutRoot.innerHTML = checkoutHead("Delivery method",
    "Step 2 of 3. Choose how this demo order would arrive. The total updates with your choice.") +
    '<div class="checkout-grid"><form id="deliveryForm">' +
    '<fieldset class="delivery-field"><legend class="visually-hidden">Delivery method</legend>' +
    DELIVERY_METHODS.map(function(method){
      var cost = deliveryCost(method.id, cartTotals(cart).subtotal);
      var selected = checkout.method === method.id;
      return '<label class="delivery-option'+(selected?" selected":"")+'">' +
        '<input type="radio" name="method" value="'+method.id+'"'+(selected?" checked":"")+'>' +
        '<span><strong>'+esc(method.label)+'</strong><small>'+esc(method.note)+'</small></span>' +
        '<span class="delivery-price">'+(cost===0?"Free":money(cost))+'</span></label>';
    }).join("") +
    '</fieldset>' +
    '<div class="checkout-actions"><button class="btn btn-outline" type="button" data-checkout-back="1">Back to details</button>' +
    '<button class="btn btn-solid" type="submit">Review demo order</button></div>' +
    '</form>' + summaryHtml(checkout.method) + '</div>';
}
function renderReviewStep(){
  var d = checkout.details;
  var method = DELIVERY_METHODS.filter(function(m){ return m.id === checkout.method; })[0];
  checkoutRoot.innerHTML = checkoutHead("Review your demo order",
    "Step 3 of 3. Check the details below, then place the demo order to see the confirmation.") +
    '<div class="checkout-grid"><div>' +
    '<section class="review-block"><div class="review-head"><h3>Your details</h3>' +
    '<button type="button" class="text-btn" data-checkout-back="1">Edit</button></div>' +
    '<p>'+esc(d.fullName)+'<br>'+esc(d.email)+(d.phone ? '<br>'+esc(d.phone) : "")+'<br>' +
    esc(d.address)+'<br>'+esc(d.city)+', '+esc(d.postcode)+'<br>'+esc(d.country)+'</p></section>' +
    '<section class="review-block"><div class="review-head"><h3>Delivery</h3>' +
    '<button type="button" class="text-btn" data-checkout-back="2">Edit</button></div>' +
    '<p><strong>'+esc(method.label)+'</strong><br>'+esc(method.note)+'</p></section>' +
    '<section class="review-block"><h3>Payment</h3>' +
    '<p class="demo-banner">Demo only. There is no payment to make in this concept store.</p>' +
    '<label class="field wide"><span>Card details</span>' +
    '<input type="text" disabled placeholder="Disabled in this demo. Do not enter card details."></label></section>' +
    '<div class="checkout-actions"><button class="btn btn-outline" type="button" data-checkout-back="2">Back to delivery</button>' +
    '<button class="btn btn-solid" type="button" data-place-order>Place demo order</button></div>' +
    '<p class="demo-note">Placing this demo order creates a reference on this page only. No payment is taken, no email is sent, and nothing is shipped.</p>' +
    '</div>' + summaryHtml(checkout.method) + '</div>';
}
function renderConfirmation(){
  var order = checkout.order;
  checkoutRoot.innerHTML = checkoutHead("Demo order confirmed",
    "That is the end of the demo checkout. Keep the reference below if you want to show how the flow finishes.") +
    '<div class="confirmation"><p class="eyebrow">Order reference</p>' +
    '<p class="order-ref">'+esc(order.reference)+'</p>' +
    '<p>Demo order for <strong>'+esc(order.details.fullName)+'</strong> ('+esc(order.details.email)+').</p>' +
    '<p>Delivery shown as <strong>'+esc(order.methodLabel)+'</strong> to '+esc(order.details.city)+', '+esc(order.details.country)+'.</p>' +
    '<div class="confirmation-lines">' +
    order.lines.map(function(line){
      return '<div class="summary-line"><span><strong>'+esc(line.name)+'</strong>' +
        '<small>'+esc(line.variantLabel)+': '+esc(line.variant)+' · Qty '+line.qty+'</small></span>' +
        '<span>'+money(line.price*line.qty)+'</span></div>';
    }).join("") +
    '<div class="total-row"><span>Subtotal</span><span>'+money(order.totals.subtotal)+'</span></div>' +
    '<div class="total-row"><span>Delivery</span><span>'+(order.totals.delivery===0?"Free":money(order.totals.delivery))+'</span></div>' +
    '<div class="total-row grand"><span>Demo total</span><span>'+money(order.totals.total)+'</span></div></div>' +
    '<p class="demo-banner">No payment was taken, no email was sent, and nothing will be shipped. Your cart has been cleared.</p>' +
    '<p><a class="btn btn-solid" href="#shop" data-finish-order>Back to the shop</a></p></div>';
}
function placeDemoOrder(){
  if (!cart.length) return;
  var method = DELIVERY_METHODS.filter(function(m){ return m.id === checkout.method; })[0];
  checkout.order = {
    reference: "BEN-" + Date.now().toString(36).toUpperCase().slice(-6) +
      Math.floor(Math.random()*900 + 100),
    details: Object.assign({}, checkout.details),
    methodLabel: method.label,
    lines: cart.map(function(line){
      var product = byId(line.id);
      var variant = variantById(product, line.variant);
      return {name:product.name, variantLabel:product.variantLabel, variant:variant.label,
              qty:line.qty, price:product.price};
    }),
    totals: cartTotals(cart, checkout.method)
  };
  cart = [];
  renderCart();   // also persists the cleared cart
  checkout.step = 4;
  renderCheckout();
  window.scrollTo(0, 0);
}
checkoutRoot.addEventListener("submit", function(e){
  e.preventDefault();
  if (e.target.id === "detailsForm"){
    var data = new FormData(e.target);
    ["fullName","email","phone","address","city","postcode","country"].forEach(function(name){
      checkout.details[name] = String(data.get(name) || "").trim();
    });
    checkout.errors = validateDetails(checkout.details);
    if (Object.keys(checkout.errors).length){ renderCheckout(); return; }
    checkout.step = 2;
    renderCheckout();
    window.scrollTo(0, 0);
  }
  if (e.target.id === "deliveryForm"){
    var chosen = e.target.querySelector('input[name="method"]:checked');
    if (chosen) checkout.method = chosen.value;
    checkout.step = 3;
    renderCheckout();
    window.scrollTo(0, 0);
  }
});
checkoutRoot.addEventListener("change", function(e){
  if (e.target.name === "method"){
    checkout.method = e.target.value;
    renderCheckout();
  }
});
checkoutRoot.addEventListener("click", function(e){
  var back = e.target.closest("[data-checkout-back]");
  if (back){
    checkout.step = Number(back.dataset.checkoutBack);
    checkout.errors = {};
    renderCheckout();
    window.scrollTo(0, 0);
    return;
  }
  if (e.target.closest("[data-place-order]")) placeDemoOrder();
  if (e.target.closest("[data-finish-order]")){
    checkout = {step:1, details:{}, method:"standard", errors:{}, order:null};
  }
});

/* ---------- Search, mobile nav, newsletter ---------- */
var searchBar = document.getElementById("searchBar");
var searchInput = document.getElementById("searchInput");
document.getElementById("searchBtn").addEventListener("click", function(){
  searchBar.classList.toggle("open");
  if (searchBar.classList.contains("open")) searchInput.focus();
});
searchInput.addEventListener("input", function(){
  searchTerm = searchInput.value.trim().toLowerCase();
  renderProducts();
  if (searchTerm){
    if (!homeView.hidden){
      document.getElementById("shop").scrollIntoView({behavior:"smooth"});
    } else if (window.location.hash !== "#shop"){
      window.location.hash = "#shop";
    }
  }
});

var burger = document.getElementById("burger"), mobileNav = document.getElementById("mobileNav");
burger.addEventListener("click", function(){
  var open = mobileNav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
});
mobileNav.addEventListener("click", function(e){
  if (e.target.tagName === "A"){ mobileNav.classList.remove("open"); burger.setAttribute("aria-expanded","false"); }
});

document.getElementById("newsForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("newsMsg").textContent =
    "Thanks for trying the demo form. This concept store does not send or store your email.";
  e.target.reset();
});

/* ---------- Start ---------- */
setFilter("All");
renderCart();
route();
})();
