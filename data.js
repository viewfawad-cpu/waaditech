// ============================================================
//  EDIT THIS FILE to change your shop details and products.
// ============================================================

var SITE = {
  name: "Waadi Tech",
  whatsapp: "971500000000",   // FAKE number. Put the real one: country code first, digits only, no + and no spaces
  currency: "PKR",
  phone: "+971 50 000 0000",
  email: "info@waaditech.com",
  address: "Your shop address here",
  hours: "Mon - Sat, 10:00 AM - 8:00 PM",
  announcements: [
    "Order in one tap on WhatsApp",
    "New arrivals added every week",
    "Cash on delivery available"
  ],
  brands: ["Brand One", "Brand Two", "Brand Three", "Brand Four", "Brand Five", "Brand Six"]
};

// id = short name used in links. Do not use spaces.
var CATEGORIES = [
  { id: "earbuds",    name: "Wireless Earbuds",   icon: "🎧" },
  { id: "watches",    name: "Smart Watches",      icon: "⌚" },
  { id: "powerbanks", name: "Power Banks",        icon: "🔋" },
  { id: "chargers",   name: "Chargers & Cables",  icon: "🔌" },
  { id: "cases",      name: "Phone Cases",        icon: "📱" },
  { id: "speakers",   name: "Speakers",           icon: "🔊" },
  { id: "gaming",     name: "Gaming",             icon: "🎮" },
  { id: "laptop",     name: "Laptop Accessories", icon: "💻" }
];

// To add a product: copy one block, give it a NEW id, and change the rest.
// tag can be "new", "sale" or "" (empty).
// old = old price (only for sale items, else remove it).
// img = photo file name, for example "images/earbuds1.jpg". Leave "" to show a placeholder.
var PRODUCTS = [
  { id: 1,  name: "Wireless Earbuds Pro",   cat: "earbuds",    brand: "Brand One",   price: 4500, old: 5500, tag: "sale", img: "", desc: "Clear sound, deep bass and a charging case. Add your own product details here." },
  { id: 2,  name: "Sport Earbuds Lite",     cat: "earbuds",    brand: "Brand Two",   price: 2800, tag: "new",  img: "", desc: "Light and comfortable earbuds for workouts and daily calls." },
  { id: 3,  name: "Smart Watch Active",     cat: "watches",    brand: "Brand Three", price: 7200, tag: "new",  img: "", desc: "Fitness tracking, notifications and a bright display." },
  { id: 4,  name: "Smart Watch Classic",    cat: "watches",    brand: "Brand One",   price: 9800, old: 11500, tag: "sale", img: "", desc: "A classic design with health tracking and long battery life." },
  { id: 5,  name: "Power Bank 20000mAh",    cat: "powerbanks", brand: "Brand Four",  price: 6500, tag: "",     img: "", desc: "Large capacity with fast charging and two output ports." },
  { id: 6,  name: "Fast Charger 30W",       cat: "chargers",   brand: "Brand Two",   price: 2200, tag: "new",  img: "", desc: "Compact fast wall charger that works with most phones." },
  { id: 7,  name: "Braided Type-C Cable",   cat: "chargers",   brand: "Brand Five",  price: 900,  old: 1200, tag: "sale", img: "", desc: "Strong braided cable for fast charging and data." },
  { id: 8,  name: "Clear Protective Case",  cat: "cases",      brand: "Brand Six",   price: 1500, tag: "",     img: "", desc: "Slim clear case with raised edges for camera protection." },
  { id: 9,  name: "Portable Bluetooth Speaker", cat: "speakers", brand: "Brand Three", price: 5400, tag: "new", img: "", desc: "Loud, waterproof and easy to carry anywhere." },
  { id: 10, name: "Gaming Headset",         cat: "gaming",     brand: "Brand Four",  price: 6900, old: 8000, tag: "sale", img: "", desc: "Surround sound with a clear microphone for long sessions." },
  { id: 11, name: "Wireless Gaming Mouse",  cat: "gaming",     brand: "Brand Five",  price: 3900, tag: "",     img: "", desc: "Fast, accurate sensor with adjustable speed." },
  { id: 12, name: "Aluminium Laptop Stand", cat: "laptop",     brand: "Brand Six",   price: 3200, tag: "new",  img: "", desc: "Foldable stand that lifts your screen to a comfortable height." }
];
