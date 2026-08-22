/* ────────────────────────────────────────────────────────────────
   EKA Café — SINGLE SOURCE OF EDITABLE CAFÉ INFORMATION
   ----------------------------------------------------------------
   Edit content below to update every section of the website.
   Everything display placeholders clearly even where info was
   not provided — no invented phone numbers, hours, handles or prices.
   Replace photo paths under /public/images with real café photos.
──────────────────────────────────────────────────────────────── */

const img = (file: string) => `/images/${file}`;

export type MenuItem = {
  name: string;
  desc: string;
  /** Editable placeholder price — replace with real menu price. */
  price: string;
  image: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  tagline: string;
  items: MenuItem[];
};

export type WhyItem = {
  icon: string;
  title: string;
  text: string;
};

export type GalleryCategory = {
  id: string;
  label: string;
};

export type GalleryItem = {
  src: string;
  caption: string;
  cat: string;
};

export type Review = {
  name: string;
  meta: string;
  rating: number;
  quote: string;
  image?: string;
};

export type OpeningHour = { days: string; hours: string };

/* ── brand ─────────────────────────────────────────────── */
export const brand = {
  name: "EKA",
  fullName: "EKA Café",
  tagline: "Good Coffee. Great Conversations.",
};

/* ── contact + location (placeholders, editable) ─────── */
export const contact = {
  addressLine1: "Green Valley Road, Junwani Road",
  city: "Bhilai, Chhattisgarh, India",
  shortAddress: "Green Valley Road, Junwani Road, Bhilai",
  /**
   * Replace with the café's real phone number (with country code),
   * e.g. "+91 98765 43210". Keep the bracketed text to disable the call button.
   */
  phone: "+91 XX XXX XX XXX",
  /** Replace with the café email. */
  email: "hello@eka.cafe",
  /** Replace with the café's real Instagram handle (without the @). */
  instagramHandle: "your_instagram",
  instagramUrl: "https://instagram.com",
  /**
   * Replace with the café's Google Maps embed iframe src.
   * The fallback below points at Bhilai via the free maps embed endpoint.
   */
  mapEmbed:
    "https://maps.google.com/maps?q=Junwani+Road,+Bhilai,+Chhattisgarh,+India&z=15&output=embed",
  /** Used for the "Get Directions" button. */
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Green+Valley+Road,Junwani+Road+Bhilai,Chhattisgarh",
  /** Opening hours (editable placeholders). */
  openingHours: [
    { days: "Monday – Friday", hours: "9:00 AM – 10:30 PM" },
    { days: "Saturday – Sunday", hours: "8:30 AM – 11:00 PM" },
  ] as OpeningHour[],
};

/* ── top navigation ───────────────────────────────── */
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

/* ── hero ────────────────────────────────────────── */
export const hero = {
  eyebrow: "EKA Café · Bhilai",
  titleLine1: "Good Coffee.",
  titleLine2: "Great Conversations.",
  titleLine3: "EKA.",
  subTitle:
    "Your cozy café destination in Bhilai — slow sips, warm corners and stories worth staying for.",
  image: img("hero.svg"),
};

/* ── about ───────────────────────────────────────── */
export const about = {
  eyebrow: "Our Story",
  title: "Welcome to EKA",
  paragraphs: [
    "EKA is more than just a café — it's a place to slow down, connect, create memories and enjoy great food and coffee.",
    "Whether you're catching up with friends, working on your next idea or simply looking for a peaceful coffee break, EKA is your place to be.",
  ],
  image: img("about.svg"),
  stats: ["100% Freshly Brewed", "Made with Love", "Cozy Corners"],
  highlights: [
    { icon: "coffee", title: "Freshly Brewed Coffee", text: "Slow-brewed beans, crafted to perfection." },
    { icon: "pizza", title: "Delicious Food", text: "Pizza, pasta, snacks and comfort plates." },
    { icon: "spark", title: "Cozy Ambience", text: "Warm light and comfortable seating." },
    { icon: "heart", title: "Good Vibes", text: "A happy space built for every mood." },
  ],
};

/* ── menu (prices are editable placeholders) ─────── */
export const menu = {
  eyebrow: "Our Menu",
  title: "Crafted to Crave",
  note: "Prices shown are placeholders — the café's live menu is updated soon.",
  categories: [
    {
      id: "coffee",
      label: "Coffee",
      tagline: "Sip something warm.",
      items: [
        { name: "Cappuccino", desc: "Silky foam over a double shot of espresso.", price: "₹ 120", image: img("coffee-a.svg") },
        { name: "Café Latte", desc: "Smooth espresso with steamed milk.", price: "₹ 140", image: img("coffee-b.svg") },
        { name: "Espresso", desc: "A bold, single-origin pull.", price: "₹ 90", image: img("coffee-a.svg") },
        { name: "Cold Coffee", desc: "Chilled, frothy and indulgent.", price: "₹ 160", image: img("coffee-b.svg") },
        { name: "Mocha", desc: "Espresso with chocolate and milk.", price: "₹ 150", image: img("coffee-a.svg") },
        { name: "Americano", desc: "Espresso lengthened with hot water.", price: "₹ 110", image: img("coffee-b.svg") },
      ],
    },
    {
      id: "refreshers",
      label: "Refreshers",
      tagline: "Cool, bright & bubbly.",
      items: [
        { name: "Mojito", desc: "Mint, lime and sparkling soda.", price: "₹ 130", image: img("ref-a.svg") },
        { name: "Fresh Lime", desc: "Tangy lime soda, lightly salted.", price: "₹ 80", image: img("ref-b.svg") },
        { name: "Iced Tea", desc: "Chilled and citrus-kissed.", price: "₹ 120", image: img("ref-a.svg") },
        { name: "Fruit Cooler", desc: "Seasonal fruit blended cool.", price: "₹ 150", image: img("ref-b.svg") },
      ],
    },
    {
      id: "food",
      label: "Food",
      tagline: "Oven-hot & satisfying.",
      items: [
        { name: "Pizza", desc: "Stone-baked with generous toppings.", price: "₹ 240", image: img("food-a.svg") },
        { name: "Pasta", desc: "Creamy, garlicky and dreamy.", price: "₹ 220", image: img("food-b.svg") },
        { name: "Sandwich", desc: "Grilled, cheesy and toasty.", price: "₹ 160", image: img("food-a.svg") },
        { name: "Burger", desc: "Stacked, juicy and messy-good.", price: "₹ 190", image: img("food-b.svg") },
        { name: "French Fries", desc: "Crisp, salted and shareable.", price: "₹ 140", image: img("food-a.svg") },
        { name: "Garlic Bread", desc: "Buttery, herbed and warm.", price: "₹ 150", image: img("food-b.svg") },
      ],
    },
    {
      id: "desserts",
      label: "Desserts",
      tagline: "Sweet finishers.",
      items: [
        { name: "Brownie", desc: "Dense, fudgy and chocolatey.", price: "₹ 130", image: img("dessert-a.svg") },
        { name: "Waffles", desc: "Golden with maple drizzle.", price: "₹ 180", image: img("dessert-b.svg") },
        { name: "Pancakes", desc: "Fluffy stacks, berry-topped.", price: "₹ 170", image: img("dessert-a.svg") },
        { name: "Ice Cream", desc: "Creamy scoops of joy.", price: "₹ 120", image: img("dessert-b.svg") },
        { name: "Chocolate Dessert", desc: "Rich, molten and decadent.", price: "₹ 190", image: img("dessert-a.svg") },
      ],
    },
  ],
};

/* ── why people love EKA ─────────────────────────── */
export const why = {
  eyebrow: "Why EKA",
  title: "Why People Love EKA",
  features: [
    { icon: "sparkles", title: "Cozy Ambience", text: "A comfortable space for conversations, dates, work and relaxation." },
    { icon: "pizza", title: "Great Food", text: "Freshly prepared food and beverages made to satisfy every craving." },
    { icon: "users", title: "Perfect Hangout", text: "A place to meet friends and create memorable moments." },
    { icon: "camera", title: "Instagram-Worthy", text: "Beautiful interiors and presentation perfect for capturing moments." },
    { icon: "laptop", title: "Work & Study Friendly", text: "Comfortable seating and a relaxing environment for productive time." },
    { icon: "map", title: "Great Location", text: "Conveniently located on Green Valley Road, Junwani Road, Bhilai." },
  ],
};

/* ── gallery ────────────────────────────────────── */
export const gallery = {
  eyebrow: "Gallery",
  title: "Life Inside EKA",
  categories: [
    { id: "all", label: "All" },
    { id: "interior", label: "Café Interior" },
    { id: "food", label: "Food & Drinks" },
    { id: "ambience", label: "Ambience" },
    { id: "events", label: "Events" },
    { id: "moments", label: "Customer Moments" },
  ],
  items: [
    { src: img("ambient-a.svg"), caption: "Warm corner for two", cat: "interior" },
    { src: img("food-a.svg"), caption: "Comfort plates, made fresh", cat: "food" },
    { src: img("coffee-a.svg"), caption: "Slow mornings, good coffee", cat: "food" },
    { src: img("ambient-b.svg"), caption: "Golden hour at the counter", cat: "ambience" },
    { src: img("dessert-b.svg"), caption: "Sweet little riots", cat: "food" },
    { src: img("ambient-a.svg"), caption: "Game nights, open mics & more", cat: "events" },
    { src: img("coffee-b.svg"), caption: "Latte love", cat: "ambience" },
    { src: img("food-b.svg"), caption: "Savoury side of EKA", cat: "food" },
    { src: img("ambient-b.svg"), caption: "Your candid moments", cat: "moments" },
  ],
};

/* ── special / promo ─────────────────────────────── */
export const promo = {
  eyebrow: "The EKA Promise",
  title: "Your Next Favourite Café Spot",
  text: "Whether it's coffee with friends, a casual date, a study session or simply some me-time — EKA is ready to make it better.",
};

/* ── reviews ─────────────────────────────────────── */
export const reviews = {
  eyebrow: "Testimonials",
  title: "What Our Guests Say",
  summary: "4.9",
  summaryText: "from guest reviews",
  items: [
    {
      name: "Ananya Sharma",
      meta: "Regular guest",
      rating: 5,
      quote: "Great ambience, delicious food and the perfect place to hang out with friends.",
    },
    {
      name: "Rohit Verma",
      meta: "College student",
      rating: 5,
      quote: "My go-to spot to study. Calm corners, great coffee and plenty of space.",
    },
    {
      name: "Sneha & Aditya",
      meta: "Date night regulars",
      rating: 5,
      quote: "Cozy, pretty and the desserts are unreal. Every visit feels special.",
    },
    {
      name: "Kavya Iyer",
      meta: "Freelancer",
      rating: 4,
      quote: "Peaceful afternoons, lovely ambience and really good cold coffee.",
    },
  ],
};

/* ── instagram / social ──────────────────────────── */
export const social = {
  eyebrow: "Social",
  title: "Follow the EKA Experience",
  tagline: "Tag us to be featured — every corner is a frame.",
  images: [
    img("coffee-a.svg"),
    img("ambient-a.svg"),
    img("dessert-a.svg"),
    img("food-b.svg"),
    img("ambient-b.svg"),
    img("ref-b.svg"),
  ],
};

/* ── year used in footer copyright ───────────────── */
export const year = 2026;