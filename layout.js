// Shared header, footer and helper functions used by every page.
// Normally you do not need to edit this file.

var NL = String.fromCharCode(10);

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function ph(label) {
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9ecfb"/><stop offset="1" stop-color="#c9f3f1"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#g)"/>' +
    '<text x="200" y="158" font-family="Arial" font-size="22" fill="#0b4aa8" text-anchor="middle">' + esc(label) + '</text></svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function imgOf(p) { return p.img || ph(p.name); }
function money(n) { return SITE.currency + " " + Number(n).toLocaleString("en-US"); }
function waLink(msg) { return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(msg); }
function getParam(k) { return new URLSearchParams(window.location.search).get(k); }

function catName(id) {
  for (var i = 0; i < CATEGORIES.length; i++) {
    if (CATEGORIES[i].id === id) return CATEGORIES[i].name;
  }
  return "";
}

function cardHtml(p) {
  var badge = p.tag === "sale" ? '<span class="badge">SALE</span>' : (p.tag === "new" ? '<span class="badge new">NEW</span>' : "");
  var old = p.old ? '<span class="old">' + money(p.old) + '</span>' : "";
  var msg = "Hello, I want to buy: " + p.name + " (" + money(p.price) + "). Please confirm availability.";
  return '<div class="card">' + badge +
    '<a href="product.html?id=' + p.id + '"><img src="' + imgOf(p) + '" alt="' + esc(p.name) + '" loading="lazy"></a>' +
    '<div class="info"><div class="brand">' + esc(p.brand || "") + '</div>' +
    '<h3><a href="product.html?id=' + p.id + '">' + esc(p.name) + '</a></h3>' +
    '<div class="price">' + money(p.price) + old + '</div>' +
    '<a class="buy" href="' + waLink(msg) + '" target="_blank" rel="noopener">Buy on WhatsApp</a></div></div>';
}

function buildHeader() {
  var catLinks = CATEGORIES.map(function (c) {
    return '<a href="shop.html?cat=' + c.id + '">' + c.icon + " " + esc(c.name) + "</a>";
  }).join("");

  var h =
    '<div class="announce" id="announce"></div>' +
    '<div class="infobar"><div class="container">' +
      '<a href="info.html?p=delivery">Delivery</a>' +
      '<a href="info.html?p=refund">Refund &amp; Return</a>' +
      '<a href="info.html?p=warranty">Warranty</a>' +
      '<a href="info.html?p=payment">How to Pay</a>' +
    '</div></div>' +
    '<header class="main"><div class="head-row">' +
      '<button class="menu-toggle" id="menuToggle" aria-label="Menu">&#9776;</button>' +
      '<a class="logo" href="index.html"><img id="logoImg" src="logo.png" alt="' + esc(SITE.name) + '"><span class="logo-text" id="logoText">' + esc(SITE.name) + '</span></a>' +
      '<form class="search" id="searchForm"><input type="search" id="searchInput" placeholder="Search products"><button type="submit">Search</button></form>' +
      '<a class="wa-btn" href="' + waLink("Hello, I need help.") + '" target="_blank" rel="noopener">WhatsApp</a>' +
    '</div>' +
    '<nav class="main-nav" id="mainNav"><div class="container">' +
      '<div class="dd" id="catDd"><span>Shop by Category &#9662;</span><div class="dd-menu">' + catLinks + '</div></div>' +
      '<a href="shop.html">All Products</a>' +
      '<a href="shop.html?tag=sale">On Sale</a>' +
      '<a href="shop.html?tag=new">New Arrivals</a>' +
      '<a href="about.html">About Us</a>' +
      '<a href="contact.html">Contact</a>' +
    '</div></nav></header>';

  document.getElementById("site-header").innerHTML = h;

  // logo fallback: show the name as text if logo.png is missing
  var li = document.getElementById("logoImg");
  li.onerror = function () {
    li.style.display = "none";
    document.getElementById("logoText").style.display = "inline-block";
  };

  // announcement rotation
  var an = document.getElementById("announce");
  var ai = 0;
  an.textContent = SITE.announcements[0];
  if (SITE.announcements.length > 1) {
    setInterval(function () {
      ai = (ai + 1) % SITE.announcements.length;
      an.textContent = SITE.announcements[ai];
    }, 4000);
  }

  // search
  var q = getParam("q");
  if (q) document.getElementById("searchInput").value = q;
  document.getElementById("searchForm").onsubmit = function (e) {
    e.preventDefault();
    var v = document.getElementById("searchInput").value.trim();
    window.location = "shop.html" + (v ? "?q=" + encodeURIComponent(v) : "");
  };

  // mobile menu and category dropdown
  document.getElementById("menuToggle").onclick = function () {
    document.getElementById("mainNav").classList.toggle("open");
  };
  document.querySelector("#catDd > span").onclick = function () {
    document.getElementById("catDd").classList.toggle("open");
  };
}

function buildFooter() {
  var catLinks = CATEGORIES.slice(0, 5).map(function (c) {
    return '<a href="shop.html?cat=' + c.id + '">' + esc(c.name) + "</a>";
  }).join("");

  var f =
    '<footer class="site"><div class="container">' +
      '<div class="foot-grid">' +
        '<div><h4>' + esc(SITE.name) + '</h4><p>Gadgets and tech accessories. Pick a product, tap Buy and we confirm your order on WhatsApp.</p></div>' +
        '<div><h4>Shop</h4>' + catLinks + '<a href="shop.html">All Products</a></div>' +
        '<div><h4>Company</h4><a href="index.html">Home</a><a href="about.html">About Us</a><a href="contact.html">Contact</a></div>' +
        '<div><h4>Support</h4><a href="info.html?p=delivery">Delivery</a><a href="info.html?p=refund">Refund &amp; Return</a><a href="info.html?p=warranty">Warranty</a><a href="info.html?p=payment">How to Pay</a></div>' +
        '<div><h4>Contact</h4>' +
          '<p>WhatsApp / Call: ' + esc(SITE.phone) + '</p>' +
          '<p>Email: ' + esc(SITE.email) + '</p>' +
          '<p>' + esc(SITE.address) + '</p>' +
          '<p>' + esc(SITE.hours) + '</p></div>' +
      '</div>' +
      '<div class="foot-bottom">&copy; ' + new Date().getFullYear() + ' ' + esc(SITE.name) + '. All rights reserved.</div>' +
    '</div></footer>' +
    '<a class="wa-float" href="' + waLink("Hello, I need help.") + '" target="_blank" rel="noopener" aria-label="WhatsApp">&#128172;</a>';

  document.getElementById("site-footer").innerHTML = f;
}

buildHeader();
buildFooter();
