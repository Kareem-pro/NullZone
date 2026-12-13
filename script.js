/* ============================================
   NullZone - Shared JavaScript
   Handles: product data, rendering, cart (localStorage),
   search, filters, forms and small animations.
   ============================================ */

// ---------- Product data ----------
// The whole catalog lives in this array of objects.
var products = [
  // Action Figures
  { id: 1, name: "Shadow Legend Figure", category: "Action Figures", price: 850, rating: 4.5,
    description: "Highly detailed 30cm collectible figure with 12 points of articulation and display base.",
    image: "https://images.pexels.com/photos/6342783/pexels-photo-6342783.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 2, name: "Hero Squad Deluxe Pack", category: "Action Figures", price: 1200, rating: 4.8,
    description: "Set of 4 heroic figures with interchangeable weapons and accessories.",
    image: "https://images.pexels.com/photos/6342784/pexels-photo-6342784.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 3, name: "Battle Army Mini Set", category: "Action Figures", price: 320, rating: 4.2,
    description: "24 colorful mini soldier figures, perfect for imaginative play and display.",
    image: "https://images.pexels.com/photos/5257333/pexels-photo-5257333.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Dolls & Dollhouses
  { id: 4, name: "Vintage Collector Doll", category: "Dolls & Dollhouses", price: 640, rating: 4.3,
    description: "Handcrafted vintage-style doll with detailed costume, a perfect gift for collectors.",
    image: "https://images.pexels.com/photos/35285980/pexels-photo-35285980.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 5, name: "Handmade Doll Family", category: "Dolls & Dollhouses", price: 450, rating: 4.6,
    description: "Soft crocheted dolls in bright clothes, safely handcrafted from natural yarn.",
    image: "https://images.pexels.com/photos/65451/pexels-photo-65451.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 6, name: "Mini Doll Keychain Trio", category: "Dolls & Dollhouses", price: 180, rating: 4.0,
    description: "Three vibrant knitted doll keychains to decorate your bag or keys.",
    image: "https://images.pexels.com/photos/368736/pexels-photo-368736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Board Games
  { id: 7, name: "Kingdom Quest Board Game", category: "Board Games", price: 950, rating: 4.7,
    description: "An adventure strategy board game for 2-6 players with dice, tokens and landmarks.",
    image: "https://images.pexels.com/photos/37983585/pexels-photo-37983585.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 8, name: "Grandmaster Chess Set", category: "Board Games", price: 780, rating: 4.9,
    description: "Tournament-size chess set with weighted pieces and folding board.",
    image: "https://images.pexels.com/photos/33647011/pexels-photo-33647011.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 9, name: "Tycoon Classic Edition", category: "Board Games", price: 560, rating: 4.4,
    description: "The famous property trading game with vintage-style pieces and cards.",
    image: "https://images.pexels.com/photos/6664576/pexels-photo-6664576.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Puzzles
  { id: 10, name: "Patience Puzzle Pack", category: "Puzzles", price: 220, rating: 4.1,
    description: "Brain-teasing puzzle set combined with letter tiles for family fun.",
    image: "https://images.pexels.com/photos/9227243/pexels-photo-9227243.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 11, name: "Rainbow Jigsaw 1000pcs", category: "Puzzles", price: 350, rating: 4.6,
    description: "1000 brightly colored pieces that build into a stunning mosaic artwork.",
    image: "https://images.pexels.com/photos/9227499/pexels-photo-9227499.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 12, name: "Minimal Art Puzzle 500pcs", category: "Puzzles", price: 260, rating: 4.3,
    description: "A modern-art themed 500-piece puzzle printed on premium thick board.",
    image: "https://images.pexels.com/photos/4124718/pexels-photo-4124718.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Video Games
  { id: 13, name: "Neon Racer Deluxe", category: "Video Games", price: 1100, rating: 4.7,
    description: "High-speed racing game with neon visuals and 40 unlockable tracks.",
    image: "https://images.pexels.com/photos/7773745/pexels-photo-7773745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 14, name: "Arena Legends Edition", category: "Video Games", price: 1350, rating: 4.8,
    description: "Action-packed arena battler with online multiplayer and seasonal events.",
    image: "https://images.pexels.com/photos/32961916/pexels-photo-32961916.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 15, name: "Shadow Strike Pro", category: "Video Games", price: 1250, rating: 4.5,
    description: "Stealth action adventure with an epic storyline and stunning graphics.",
    image: "https://images.pexels.com/photos/14189711/pexels-photo-14189711.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Controllers & Joysticks
  { id: 16, name: "Retro Arcade Stick", category: "Controllers & Joysticks", price: 2200, rating: 4.6,
    description: "Classic arcade joystick with sanwa-style parts for fighting games.",
    image: "https://images.pexels.com/photos/30512715/pexels-photo-30512715.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 17, name: "Vintage Cabinet Controller", category: "Controllers & Joysticks", price: 1650, rating: 4.2,
    description: "Nostalgic arcade-style controller panel compatible with PC and consoles.",
    image: "https://images.pexels.com/photos/16781975/pexels-photo-16781975.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 18, name: "Duo Arcade Panel", category: "Controllers & Joysticks", price: 1950, rating: 4.4,
    description: "Two-player arcade control panel with premium buttons and joysticks.",
    image: "https://images.pexels.com/photos/29335744/pexels-photo-29335744.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Gaming Headsets
  { id: 19, name: "Focus Pro Headset", category: "Gaming Headsets", price: 1450, rating: 4.7,
    description: "Surround sound headset with noise-cancelling microphone and soft ear cups.",
    image: "https://images.pexels.com/photos/15367435/pexels-photo-15367435.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 20, name: "Neon Wave Headset", category: "Gaming Headsets", price: 990, rating: 4.5,
    description: "RGB-lit headset with deep bass drivers and a lightweight frame.",
    image: "https://images.pexels.com/photos/10670819/pexels-photo-10670819.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 21, name: "Crystal Clear White Headset", category: "Gaming Headsets", price: 1180, rating: 4.3,
    description: "Clean white design with 7.1 virtual surround and memory foam cushions.",
    image: "https://images.pexels.com/photos/28993064/pexels-photo-28993064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // VR Headsets
  { id: 22, name: "Immerse One VR", category: "VR Headsets", price: 9500, rating: 4.8,
    description: "Standalone VR headset with 4K optics and 120Hz refresh rate.",
    image: "https://images.pexels.com/photos/7561900/pexels-photo-7561900.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 23, name: "Immerse Lite Home VR", category: "VR Headsets", price: 7800, rating: 4.5,
    description: "Comfortable home VR system with intuitive touch controllers included.",
    image: "https://images.pexels.com/photos/36812934/pexels-photo-36812934.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 24, name: "Starter VR Explorer", category: "VR Headsets", price: 3200, rating: 4.0,
    description: "Affordable smartphone-powered VR viewer, perfect first step into VR.",
    image: "https://images.pexels.com/photos/5207559/pexels-photo-5207559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Gaming Keyboards & Mice
  { id: 25, name: "Spectrum RGB Combo", category: "Gaming Keyboards & Mice", price: 1750, rating: 4.6,
    description: "Mechanical keyboard and mouse combo with per-key RGB customization.",
    image: "https://images.pexels.com/photos/28779689/pexels-photo-28779689.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 26, name: "Precision Wireless Kit", category: "Gaming Keyboards & Mice", price: 1490, rating: 4.4,
    description: "Low-latency wireless keyboard and mouse set for competitive play.",
    image: "https://images.pexels.com/photos/4792731/pexels-photo-4792731.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 27, name: "Night Hunter Mouse + Pad", category: "Gaming Keyboards & Mice", price: 860, rating: 4.3,
    description: "16000 DPI illuminated mouse bundled with a smooth control mousepad.",
    image: "https://images.pexels.com/photos/8176505/pexels-photo-8176505.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Gaming Consoles
  { id: 28, name: "PlayHub 5 Console", category: "Gaming Consoles", price: 32000, rating: 4.9,
    description: "Next-generation console with ultra-fast SSD and ray-traced graphics.",
    image: "https://images.pexels.com/photos/9069289/pexels-photo-9069289.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 29, name: "Living Room Fun Bundle", category: "Gaming Consoles", price: 28500, rating: 4.7,
    description: "Console bundle with two controllers and a 3-month game subscription.",
    image: "https://images.pexels.com/photos/9069213/pexels-photo-9069213.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 30, name: "Party Play Console Pack", category: "Gaming Consoles", price: 19500, rating: 4.4,
    description: "Family-friendly console with motion controllers for group games.",
    image: "https://images.pexels.com/photos/12718842/pexels-photo-12718842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Gaming Chairs
  { id: 31, name: "Squad Ergo Chair", category: "Gaming Chairs", price: 7400, rating: 4.6,
    description: "Ergonomic gaming chair with lumbar support and reclining backrest.",
    image: "https://images.pexels.com/photos/7862609/pexels-photo-7862609.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 32, name: "Marathon Pro Chair", category: "Gaming Chairs", price: 8900, rating: 4.8,
    description: "Premium leather chair with 4D armrests and memory foam head pillow.",
    image: "https://images.pexels.com/photos/7858750/pexels-photo-7858750.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 33, name: "Studio Setup Chair", category: "Gaming Chairs", price: 6200, rating: 4.2,
    description: "Compact gaming chair that fits any battle station or home office.",
    image: "https://images.pexels.com/photos/11382771/pexels-photo-11382771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },

  // Gaming Accessories
  { id: 34, name: "Glow Gear Bundle", category: "Gaming Accessories", price: 2300, rating: 4.5,
    description: "Accessory bundle: headset stand, controller skins, cable set and more.",
    image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 35, name: "Pulse Glow Controller", category: "Gaming Accessories", price: 1550, rating: 4.4,
    description: "Wireless controller with glowing edges and programmable back buttons.",
    image: "https://images.pexels.com/photos/20519465/pexels-photo-20519465.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 36, name: "Snack Squad Controller Set", category: "Gaming Accessories", price: 1100, rating: 4.1,
    description: "Two stylish controllers in red and black for co-op nights with friends.",
    image: "https://images.pexels.com/photos/7776877/pexels-photo-7776877.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { id: 37, name: "Speed Dual Mouse Duo", category: "Gaming Accessories", price: 940, rating: 4.2,
    description: "Pair of lightweight wireless mice with adjustable DPI and silent clicks.",
    image: "https://images.pexels.com/photos/6804455/pexels-photo-6804455.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" }
];

// ---------- Category data (with images for the Categories page) ----------
var categories = [
  { name: "Action Figures", image: "https://images.pexels.com/photos/6342783/pexels-photo-6342783.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Dolls & Dollhouses", image: "https://images.pexels.com/photos/65451/pexels-photo-65451.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Board Games", image: "https://images.pexels.com/photos/37983585/pexels-photo-37983585.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Puzzles", image: "https://images.pexels.com/photos/9227499/pexels-photo-9227499.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Video Games", image: "https://images.pexels.com/photos/7773745/pexels-photo-7773745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Controllers & Joysticks", image: "https://images.pexels.com/photos/30512715/pexels-photo-30512715.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Gaming Headsets", image: "https://images.pexels.com/photos/10670819/pexels-photo-10670819.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "VR Headsets", image: "https://images.pexels.com/photos/7561900/pexels-photo-7561900.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Gaming Keyboards & Mice", image: "https://images.pexels.com/photos/28779689/pexels-photo-28779689.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Gaming Consoles", image: "https://images.pexels.com/photos/9069289/pexels-photo-9069289.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Gaming Chairs", image: "https://images.pexels.com/photos/7858750/pexels-photo-7858750.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { name: "Gaming Accessories", image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" }
];

// ---------- Shopping cart (saved in localStorage) ----------
var cart = [];

function loadCart() {
  var saved = localStorage.getItem("nullzone-cart");
  if (saved) {
    cart = JSON.parse(saved);
  }
}

function saveCart() {
  localStorage.setItem("nullzone-cart", JSON.stringify(cart));
}

// Find a product object by its id
function getProductById(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}

// Add a product to the cart (or increase its quantity)
function addToCart(productId, quantity) {
  var qty = quantity || 1; // default quantity is 1
  var existingItem = null;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      existingItem = cart[i];
      break;
    }
  }

  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.push({ id: productId, quantity: qty });
  }

  saveCart();
  updateCartCount(true);
  showToast("Added to cart: " + getProductById(productId).name);
}

function removeFromCart(productId) {
  // keep only items with a different id
  cart = cart.filter(function (item) {
    return item.id !== productId;
  });
  saveCart();
  updateCartCount(false);
}

function changeQuantity(productId, change) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].quantity += change;
      // remove the item if quantity drops to 0
      if (cart[i].quantity <= 0) {
        removeFromCart(productId);
        return;
      }
      break;
    }
  }
  saveCart();
  updateCartCount(false);
}

function getCartTotalItems() {
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total += cart[i].quantity;
  }
  return total;
}

// Update the small number badge on the cart icon in the navbar
function updateCartCount(animate) {
  var badge = document.getElementById("cart-count");
  if (!badge) return; // safety check
  badge.textContent = getCartTotalItems();
  if (animate) {
    badge.classList.remove("bump");
    // restart the animation
    void badge.offsetWidth;
    badge.classList.add("bump");
  }
}

// Show a short toast message at the bottom-right corner
function showToast(message) {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  // hide the toast after 2.5 seconds
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2500);
}

// Format a number as Egyptian Pounds, e.g. "EGP 1,200"
function formatPrice(value) {
  return "EGP " + value.toLocaleString("en-EG");
}

// ---------- Rendering helpers ----------
function createProductCard(product) {
  var card = document.createElement("div");
  card.className = "product-card fade-in";
  card.innerHTML =
    '<div class="product-image"><img src="' + product.image + '" alt="' + product.name + '" loading="lazy"></div>' +
    '<div class="product-info">' +
      '<span class="product-category">' + product.category + '</span>' +
      '<h3 class="product-name">' + product.name + '</h3>' +
      '<p class="product-description">' + product.description + '</p>' +
      '<div class="product-rating">' + product.rating + ' &#9733;&#9733;&#9733;&#9733;&#9733;</div>' +
      '<span class="product-price">' + formatPrice(product.price) + '</span>' +
      '<button class="btn btn-primary btn-small add-to-cart-btn" data-id="' + product.id + '">Add to Cart</button>' +
    '</div>';
  return card;
}

// Render a list of products into a grid element
function renderProducts(gridElement, productList) {
  gridElement.innerHTML = ""; // clear previous content
  if (productList.length === 0) {
    gridElement.innerHTML = '<p class="no-results">No products found. Try a different search or category.</p>';
    return;
  }
  for (var i = 0; i < productList.length; i++) {
    gridElement.appendChild(createProductCard(productList[i]));
  }
  observeFadeIn();
}

// Render the small category strip on the home page
function renderCategoryStrip(element, maxCount) {
  element.innerHTML = "";
  var count = Math.min(maxCount || categories.length, categories.length);
  for (var i = 0; i < count; i++) {
    var cat = categories[i];
    var link = document.createElement("a");
    link.className = "category-card fade-in";
    link.href = "products.html?category=" + encodeURIComponent(cat.name);
    link.innerHTML = '<img src="' + cat.image + '" alt="' + cat.name + '" loading="lazy">' +
                     '<span>' + cat.name + '</span>';
    element.appendChild(link);
  }
  observeFadeIn();
}

// ---------- Page setup (runs depending on the current page) ----------
// Detects which page we are on by the id of the <body> tag.
function initPage() {
  loadCart();
  updateCartCount(false);

  var page = document.body.id;

  if (page === "page-home") initHomePage();
  if (page === "page-products") initProductsPage();
  if (page === "page-categories") initCategoriesPage();
  if (page === "page-product") initProductDetailsPage();
  if (page === "page-cart") initCartPage();
  if (page === "page-about") initAboutPage();
}

// ----- Home page -----
function initHomePage() {
  var featuredGrid = document.getElementById("featured-products");
  if (featuredGrid) {
    // show 8 featured products (first 8 in the list)
    renderProducts(featuredGrid, products.slice(0, 8));
  }

  var categoryStrip = document.getElementById("home-categories");
  if (categoryStrip) {
    renderCategoryStrip(categoryStrip, 6);
  }

  var offerGrid = document.getElementById("offer-products");
  if (offerGrid) {
    // special offers: 4 highlighted products
    renderProducts(offerGrid, [products[27], products[18], products[6], products[34]]);
  }
}

// ----- Products page (search + filters) -----
function initProductsPage() {
  var grid = document.getElementById("products-grid");
  var searchInput = document.getElementById("search-input");
  var filterButtons = document.querySelectorAll(".filter-btn");

  var currentCategory = "All";

  // read the category from the URL (when arriving from another page)
  var urlParams = new URLSearchParams(window.location.search);
  var categoryFromUrl = urlParams.get("category");
  if (categoryFromUrl) {
    currentCategory = categoryFromUrl;
  }

  // This function decides which products to show right now
  function applyFilters() {
    var searchText = searchInput.value.toLowerCase();
    var filtered = [];

    for (var i = 0; i < products.length; i++) {
      var product = products[i];
      var matchesCategory = currentCategory === "All" || product.category === currentCategory;
      var matchesSearch =
        product.name.toLowerCase().indexOf(searchText) !== -1 ||
        product.category.toLowerCase().indexOf(searchText) !== -1;

      if (matchesCategory && matchesSearch) {
        filtered.push(product);
      }
    }
    renderProducts(grid, filtered);
  }

  // mark the correct filter button as active
  filterButtons.forEach(function (btn) {
    if (btn.dataset.category === currentCategory) {
      btn.classList.add("active");
    }
    btn.addEventListener("click", function () {
      currentCategory = btn.dataset.category;
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      applyFilters();
    });
  });

  searchInput.addEventListener("input", applyFilters);
  applyFilters(); // show products on first load
}

// ----- Categories page -----
function initCategoriesPage() {
  var grid = document.getElementById("categories-grid");
  if (!grid) return;
  grid.innerHTML = "";
  for (var i = 0; i < categories.length; i++) {
    var cat = categories[i];
    var tile = document.createElement("div");
    tile.className = "category-tile fade-in";
    tile.innerHTML =
      '<img src="' + cat.image + '" alt="' + cat.name + '" loading="lazy">' +
      '<div class="category-tile-overlay">' +
        '<h3>' + cat.name + '</h3>' +
        '<a class="btn btn-primary btn-small" href="products.html?category=' + encodeURIComponent(cat.name) + '">Shop Now</a>' +
      '</div>';
    grid.appendChild(tile);
  }
  observeFadeIn();
}

// ----- Product details page -----
function initProductDetailsPage() {
  var urlParams = new URLSearchParams(window.location.search);
  var productId = parseInt(urlParams.get("id"), 10);
  var product = getProductById(productId);

  // if the id is wrong, go back to the products page
  if (!product) {
    window.location.href = "products.html";
    return;
  }

  // fill in the product information
  document.getElementById("detail-image").src = product.image;
  document.getElementById("detail-image").alt = product.name;
  document.getElementById("detail-category").textContent = product.category;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-rating").textContent = product.rating + " \u2605\u2605\u2605\u2605\u2605";
  document.getElementById("detail-price").textContent = formatPrice(product.price);
  document.getElementById("detail-description").textContent = product.description;

  // quantity selector (+ / - buttons)
  var quantityValue = document.getElementById("quantity-value");
  var quantity = 1;
  document.getElementById("quantity-decrease").addEventListener("click", function () {
    if (quantity > 1) { quantity--; quantityValue.textContent = quantity; }
  });
  document.getElementById("quantity-increase").addEventListener("click", function () {
    quantity++; quantityValue.textContent = quantity;
  });

  document.getElementById("add-to-cart-detail").addEventListener("click", function () {
    addToCart(product.id, quantity);
  });

  // related products: same category, without the current product
  var relatedGrid = document.getElementById("related-products");
  var related = products.filter(function (p) {
    return p.category === product.category && p.id !== product.id;
  });
  // not enough items in the same category? fill with other products
  for (var i = 0; related.length < 4 && i < products.length; i++) {
    if (products[i].id !== product.id && related.indexOf(products[i]) === -1) {
      related.push(products[i]);
    }
  }
  renderProducts(relatedGrid, related.slice(0, 4));
}

// ----- Cart page -----
function initCartPage() {
  var itemsContainer = document.getElementById("cart-items");
  var emptyMessage = document.getElementById("cart-empty");
  var summaryBox = document.getElementById("cart-summary");

  function renderCart() {
    itemsContainer.innerHTML = "";

    // empty cart: show a friendly message
    if (cart.length === 0) {
      emptyMessage.style.display = "block";
      summaryBox.style.display = "none";
      return;
    }

    emptyMessage.style.display = "none";
    summaryBox.style.display = "block";

    var subtotal = 0;

    for (var i = 0; i < cart.length; i++) {
      var item = cart[i];
      var product = getProductById(item.id);
      var lineTotal = product.price * item.quantity;
      subtotal += lineTotal;

      var row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML =
        '<img src="' + product.image + '" alt="' + product.name + '">' +
        '<div class="cart-item-details">' +
          '<h3>' + product.name + '</h3>' +
          '<p>' + formatPrice(product.price) + ' each</p>' +
        '</div>' +
        '<div class="cart-item-actions">' +
          '<div class="quantity-selector">' +
            '<button class="qty-decrease" data-id="' + product.id + '">-</button>' +
            '<span>' + item.quantity + '</span>' +
            '<button class="qty-increase" data-id="' + product.id + '">+</button>' +
          '</div>' +
          '<strong>' + formatPrice(lineTotal) + '</strong>' +
          '<button class="remove-btn" data-id="' + product.id + '" title="Remove">&#10005;</button>' +
        '</div>';
      itemsContainer.appendChild(row);
    }

    // delivery is free, but we still show the line for clarity
    var delivery = 0;
    document.getElementById("summary-subtotal").textContent = formatPrice(subtotal);
    document.getElementById("summary-delivery").textContent = delivery === 0 ? "Free" : formatPrice(delivery);
    document.getElementById("summary-total").textContent = formatPrice(subtotal + delivery);
  }

  // handle +/- and remove clicks (event delegation on the container)
  itemsContainer.addEventListener("click", function (event) {
    var target = event.target;
    var productId = parseInt(target.dataset.id, 10);
    if (target.classList.contains("qty-increase")) {
      changeQuantity(productId, 1);
      renderCart();
    } else if (target.classList.contains("qty-decrease")) {
      changeQuantity(productId, -1);
      renderCart();
    } else if (target.classList.contains("remove-btn")) {
      removeFromCart(productId);
      renderCart();
    }
  });

  renderCart();
}

// ----- About & Contact page -----
function initAboutPage() {
  var form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    var name = document.getElementById("contact-name");
    var email = document.getElementById("contact-email");
    var subject = document.getElementById("contact-subject");
    var message = document.getElementById("contact-message");
    var successBox = document.getElementById("form-success");
    var isValid = true;

    // simple validation: every field must be filled, email must contain @
    [name, email, subject, message].forEach(function (field) {
      field.classList.remove("invalid");
    });

    if (name.value.trim() === "") { name.classList.add("invalid"); isValid = false; }
    if (email.value.trim() === "" || email.value.indexOf("@") === -1) { email.classList.add("invalid"); isValid = false; }
    if (subject.value.trim() === "") { subject.classList.add("invalid"); isValid = false; }
    if (message.value.trim() === "") { message.classList.add("invalid"); isValid = false; }

    if (isValid) {
      successBox.style.display = "block";
      form.reset();
      // hide the success message after 4 seconds
      setTimeout(function () { successBox.style.display = "none"; }, 4000);
    }
  });
}

// ---------- Global setups (run on every page) ----------
// Mobile hamburger menu
function initNavbar() {
  var toggle = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
  }

  // highlight the link of the current page
  var currentPage = document.body.id.replace("page-", "") + ".html";
  var links = document.querySelectorAll(".nav-links a");
  links.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href && href.indexOf(currentPage) !== -1) {
      link.classList.add("active");
    }
  });
}

// Fade-in effect: adds the .visible class when a section scrolls into view
var fadeObserver = null;

function observeFadeIn() {
  if (!("IntersectionObserver" in window)) {
    // very old browser: just show everything
    var elements = document.querySelectorAll(".fade-in");
    elements.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  if (!fadeObserver) {
    fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
  }
  var items = document.querySelectorAll(".fade-in:not(.visible)");
  items.forEach(function (el) { fadeObserver.observe(el); });
}

// One "Add to Cart" listener for the whole page (event delegation)
function initAddToCartButtons() {
  document.addEventListener("click", function (event) {
    if (event.target.classList.contains("add-to-cart-btn")) {
      var productId = parseInt(event.target.dataset.id, 10);
      addToCart(productId, 1);
    }
  });
}

// ---------- Start everything ----------
document.addEventListener("DOMContentLoaded", function () {
  initNavbar();
  initAddToCartButtons();
  initPage();
  observeFadeIn();
});
