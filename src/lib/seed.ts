import type { SiteSettings } from "./types";

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const SEED_CATEGORIES = [
  { name: "Handbags & Purses", description: "Structured silhouettes and soft leather icons, crafted to be carried forever.", image: img("photo-1584917865442-de89df76afd3", 900) },
  { name: "Watches", description: "Precise timepieces that balance heritage craftsmanship with modern elegance.", image: img("photo-1523275335684-37898b6baf30", 900) },
  { name: "Jewellery", description: "Fine statement pieces and delicate details for every occasion.", image: img("photo-1611652022419-a9419f74343d", 900) },
  { name: "Necklaces & Bracelets", description: "Layers of meaning, light and luminous metal.", image: img("photo-1515562141207-7a88fb7ce338", 900) },
  { name: "Sunglasses", description: "Refined frames that protect your eyes and define your profile.", image: img("photo-1511499767150-a48a237f0083", 900) },
  { name: "Fashion Accessories", description: "The finishing touches that make an outfit unmistakably yours.", image: img("photo-1529139574466-a303027c1d8b", 900) },
  { name: "Beauty Accessories", description: "Beautiful tools and essentials for your daily ritual.", image: img("photo-1596462502278-27bfdc403348", 900) },
  { name: "Women's Accessories", description: "A curated edit of feminine elegance for day and evening.", image: img("photo-1483985988355-763728e1935b", 900) },
  { name: "Men's Accessories", description: "Considered essentials with quiet confidence and polish.", image: img("photo-1490481651871-ab68de25d43d", 900) },
  { name: "New Arrivals", description: "The newest expressions of the OREZY point of view.", image: img("photo-1539109136881-3be0616acf4b", 900) },
  { name: "Best Sellers", description: "The pieces our community returns to again and again.", image: img("photo-1548036328-c9fa89d128fa", 900) },
];

export const SEED_PRODUCTS = [
  { name: "Aurelia Structured Leather Tote", category: "Handbags & Purses", description: "A sculpted tote in supple full-grain leather with a gold-tone signature clasp. Spacious enough for the day, refined enough for the evening.", price: 268000, compare_at_price: 320000, images: [img("photo-1584917865442-de89df76afd3"), img("photo-1548036328-c9fa89d128fa"), img("photo-1590874103328-eac38a683ce7")], colors: ["Black", "Champagne", "Cognac"], sizes: [], stock: 14, is_new: true, is_bestseller: true },
  { name: "Solène Mini Shoulder Bag", category: "Handbags & Purses", description: "An elegant mini silhouette with a chain strap and polished hardware — the perfect companion for occasions that call for less.", price: 195000, compare_at_price: null, images: [img("photo-1590874103328-eac38a683ce7"), img("photo-1584917865442-de89df76afd3")], colors: ["Black", "Gold"], sizes: [], stock: 9, is_new: true, is_bestseller: false },
  { name: "Maison Quilted Clutch", category: "Handbags & Purses", description: "A jewel of a clutch with diamond quilting and a discreet magnetic closure. Designed to be held, not carried.", price: 142000, compare_at_price: 175000, images: [img("photo-1548036328-c9fa89d128fa"), img("photo-1590874103328-eac38a683ce7")], colors: ["Ivory", "Black", "Rose"], sizes: [], stock: 6, is_new: false, is_bestseller: true },
  { name: "Vesper Crossbody Satchel", category: "Handbags & Purses", description: "A compact satchel with clean architectural lines, an adjustable strap and a soft suede interior.", price: 210000, compare_at_price: null, images: [img("photo-1584917865442-de89df76afd3"), img("photo-1529139574466-a303027c1d8b")], colors: ["Camel", "Black"], sizes: [], stock: 11, is_new: false, is_bestseller: false },
  { name: "Chrono Gold Automatic Watch", category: "Watches", description: "A statement automatic timepiece with a brushed gold case, sunray dial and sapphire crystal.", price: 345000, compare_at_price: 410000, images: [img("photo-1523275335684-37898b6baf30"), img("photo-1524592094714-0f0654e20314"), img("photo-1508057198894-247b23fe5ade")], colors: ["Gold", "Silver"], sizes: [], stock: 7, is_new: false, is_bestseller: true },
  { name: "Noir Minimalist Watch", category: "Watches", description: "Understated and exact: a matte black dial, slim case and leather strap for everyday precision.", price: 189000, compare_at_price: null, images: [img("photo-1524592094714-0f0654e20314"), img("photo-1508057198894-247b23fe5ade")], colors: ["Black", "Silver"], sizes: [], stock: 16, is_new: true, is_bestseller: false },
  { name: "Astra Steel Bracelet Watch", category: "Watches", description: "A polished steel bracelet watch with a champagne dial — effortless polish for every hour.", price: 255000, compare_at_price: 290000, images: [img("photo-1508057198894-247b23fe5ade"), img("photo-1523275335684-37898b6baf30")], colors: ["Silver", "Champagne"], sizes: [], stock: 10, is_new: false, is_bestseller: true },
  { name: "Éclat Pendant Necklace", category: "Jewellery", description: "A delicate gold chain with a hand-set crystal pendant that catches light with every movement.", price: 118000, compare_at_price: null, images: [img("photo-1611652022419-a9419f74343d"), img("photo-1515562141207-7a88fb7ce338")], colors: ["Gold", "Rose Gold"], sizes: [], stock: 22, is_new: true, is_bestseller: true },
  { name: "Rivière Statement Earrings", category: "Jewellery", description: "Sculptural drop earrings with a fluid silhouette, finished in polished 18k gold plating.", price: 96000, compare_at_price: 124000, images: [img("photo-1535632066927-ab7c9ab60908"), img("photo-1602173574767-37ac01994b2a")], colors: ["Gold", "Silver"], sizes: [], stock: 18, is_new: false, is_bestseller: true },
  { name: "Lumière Tennis Bracelet", category: "Necklaces & Bracelets", description: "A line of brilliant stones set in a flexible band — a modern classic for the wrist.", price: 165000, compare_at_price: 199000, images: [img("photo-1603561591411-07134e71a2a9"), img("photo-1611085583191-a3b181a88401")], colors: ["Silver", "Gold"], sizes: ["Small", "Medium", "Large"], stock: 12, is_new: false, is_bestseller: true },
  { name: "Céleste Layered Necklace Set", category: "Necklaces & Bracelets", description: "Three delicate chains designed to layer together or be worn alone. An instant edit of elegance.", price: 132000, compare_at_price: null, images: [img("photo-1515562141207-7a88fb7ce338"), img("photo-1599643478518-a784e5dc4c8f")], colors: ["Gold"], sizes: [], stock: 15, is_new: true, is_bestseller: false },
  { name: "Solstice Cuff Bracelet", category: "Necklaces & Bracelets", description: "A wide sculptural cuff with a brushed finish and subtle gold edge — architectural and light.", price: 108000, compare_at_price: null, images: [img("photo-1611085583191-a3b181a88401"), img("photo-1603561591411-07134e71a2a9")], colors: ["Gold", "Silver"], sizes: [], stock: 8, is_new: false, is_bestseller: false },
  { name: "Vista Cat-Eye Sunglasses", category: "Sunglasses", description: "A refined cat-eye frame with gradient lenses and a slender gold bridge.", price: 128000, compare_at_price: 155000, images: [img("photo-1511499767150-a48a237f0083"), img("photo-1572635196237-14b3f281503f")], colors: ["Black", "Tortoise", "Champagne"], sizes: [], stock: 19, is_new: true, is_bestseller: true },
  { name: "Avière Classic Aviators", category: "Sunglasses", description: "Timeless aviators, lightweight metal frames and tinted lenses for an effortlessly polished look.", price: 112000, compare_at_price: null, images: [img("photo-1572635196237-14b3f281503f"), img("photo-1508296695146-257a814070b4")], colors: ["Gold", "Silver"], sizes: [], stock: 24, is_new: false, is_bestseller: false },
  { name: "Noir Square Frame Sunglasses", category: "Sunglasses", description: "A strong square silhouette in glossy acetate with polarized lenses and gold detailing.", price: 145000, compare_at_price: 178000, images: [img("photo-1508296695146-257a814070b4"), img("photo-1511499767150-a48a237f0083")], colors: ["Black", "Ivory"], sizes: [], stock: 13, is_new: false, is_bestseller: true },
  { name: "Satin Silk Scarf", category: "Fashion Accessories", description: "A generous silk scarf with a hand-drawn print and hand-rolled edges. Wear it a dozen ways.", price: 92000, compare_at_price: 115000, images: [img("photo-1529139574466-a303027c1d8b"), img("photo-1483985988355-763728e1935b")], colors: ["Champagne", "Black", "Sage"], sizes: [], stock: 28, is_new: true, is_bestseller: true },
  { name: "Cinto Leather Belt", category: "Fashion Accessories", description: "A smooth leather belt with a sculpted gold buckle — the quiet detail that completes a look.", price: 86000, compare_at_price: null, images: [img("photo-1553062407-98eeb64c6a62"), img("photo-1490481651871-ab68de25d43d")], colors: ["Black", "Cognac"], sizes: ["S", "M", "L", "XL"], stock: 20, is_new: false, is_bestseller: false },
  { name: "Atelier Gloves", category: "Fashion Accessories", description: "Soft leather gloves with a fine lining and a discreet signature clasp.", price: 78000, compare_at_price: null, images: [img("photo-1573408301185-9146fe634ad0"), img("photo-1529139574466-a303027c1d8b")], colors: ["Black", "Camel"], sizes: ["S", "M", "L"], stock: 14, is_new: false, is_bestseller: false },
  { name: "Rose Quartz Gua Sha Set", category: "Beauty Accessories", description: "A polished rose quartz tool and companion serum, presented in a signature OREZY box.", price: 68000, compare_at_price: 88000, images: [img("photo-1596462502278-27bfdc403348"), img("photo-1596704017254-9b121068fb31")], colors: ["Rose"], sizes: [], stock: 25, is_new: true, is_bestseller: false },
  { name: "Lumière Makeup Brush Set", category: "Beauty Accessories", description: "Eight ultra-soft, hand-finished brushes in a champagne case for a flawless daily ritual.", price: 82000, compare_at_price: null, images: [img("photo-1596704017254-9b121068fb31"), img("photo-1596462502278-27bfdc403348")], colors: ["Champagne"], sizes: [], stock: 17, is_new: false, is_bestseller: true },
  { name: "Pearl Essence Hair Clip Set", category: "Women's Accessories", description: "A pair of luminous pearl clips that add a subtle gleam to any hairstyle.", price: 54000, compare_at_price: 69000, images: [img("photo-1487222477894-8943e31ef7b2"), img("photo-1599643478518-a784e5dc4c8f")], colors: ["Ivory"], sizes: [], stock: 30, is_new: true, is_bestseller: false },
  { name: "Belle Soirée Evening Clutch", category: "Women's Accessories", description: "A crystal-adorned evening clutch with a silk lining and detachable chain.", price: 198000, compare_at_price: 235000, images: [img("photo-1590874103328-eac38a683ce7"), img("photo-1548036328-c9fa89d128fa")], colors: ["Black", "Gold"], sizes: [], stock: 5, is_new: false, is_bestseller: true },
  { name: "Heritage Leather Wallet", category: "Men's Accessories", description: "A slim full-grain leather wallet with a refined interior and RFID protection.", price: 96000, compare_at_price: null, images: [img("photo-1490481651871-ab68de25d43d"), img("photo-1553062407-98eeb64c6a62")], colors: ["Black", "Cognac"], sizes: [], stock: 21, is_new: false, is_bestseller: true },
  { name: "Cufflinks Noir", category: "Men's Accessories", description: "A pair of polished onyx cufflinks with a gold rim, presented in a gift box.", price: 88000, compare_at_price: 110000, images: [img("photo-1611652022419-a9419f74343d"), img("photo-1535632066927-ab7c9ab60908")], colors: ["Gold"], sizes: [], stock: 16, is_new: true, is_bestseller: false },
  { name: "Onyx Tie Bar", category: "Men's Accessories", description: "A slim, weighted tie bar with a brushed gold finish and engraved signature.", price: 58000, compare_at_price: null, images: [img("photo-1523275335684-37898b6baf30"), img("photo-1490481651871-ab68de25d43d")], colors: ["Gold", "Silver"], sizes: [], stock: 26, is_new: true, is_bestseller: false },
  { name: "Aurora Signature Ring", category: "New Arrivals", description: "The newest addition to the OREZY signature line — a fluid gold band with a luminous finish.", price: 124000, compare_at_price: null, images: [img("photo-1602173574767-37ac01994b2a"), img("photo-1611652022419-a9419f74343d")], colors: ["Gold", "Rose Gold"], sizes: ["6", "7", "8", "9"], stock: 12, is_new: true, is_bestseller: false },
  { name: "Opal Hour Earrings", category: "New Arrivals", description: "Fresh from the atelier: petite opal drops with a warm gold setting.", price: 138000, compare_at_price: 165000, images: [img("photo-1535632066927-ab7c9ab60908"), img("photo-1599643478518-a784e5dc4c8f")], colors: ["Gold"], sizes: [], stock: 9, is_new: true, is_bestseller: false },
  { name: "The OREZY Icon Bag", category: "Best Sellers", description: "Our most-loved silhouette: a timeless top-handle bag with the signature crown clasp.", price: 285000, compare_at_price: 340000, images: [img("photo-1548036328-c9fa89d128fa"), img("photo-1584917865442-de89df76afd3")], colors: ["Black", "Champagne", "Cognac"], sizes: [], stock: 8, is_new: false, is_bestseller: true },
  { name: "Signature Gold Hoops", category: "Best Sellers", description: "The hoop that goes with everything — substantial, light and beautifully finished.", price: 105000, compare_at_price: 130000, images: [img("photo-1611652022419-a9419f74343d"), img("photo-1603561591411-07134e71a2a9")], colors: ["Gold", "Silver"], sizes: ["Small", "Large"], stock: 32, is_new: false, is_bestseller: true },
];

export const SEED_TESTIMONIALS = [
  { name: "Amara O.", role: "Lagos, Nigeria", quote: "The packaging alone felt like a gift. The quality of my Aurelia tote is extraordinary — I get compliments everywhere I go.", avatar: "AO" },
  { name: "Zainab R.", role: "Abuja, Nigeria", quote: "OREZY has completely changed how I accessorise. Everything feels considered, elegant and so beautifully made.", avatar: "ZR" },
  { name: "Temitope A.", role: "Ibadan, Nigeria", quote: "I ordered on WhatsApp and the whole experience was seamless. My sunglasses arrived perfectly boxed.", avatar: "TA" },
  { name: "Ngozi E.", role: "Port Harcourt, Nigeria", quote: "The jewellery is even more stunning in person. This is the kind of boutique I have been looking for.", avatar: "NE" },
  { name: "Bola S.", role: "Lagos, Nigeria", quote: "Impeccable taste. Every piece I have bought from OREZY feels like an investment in my style.", avatar: "BS" },
  { name: "Hauwa M.", role: "Kano, Nigeria", quote: "Elegant, affordable and genuinely unique. OREZY is my go-to for gifts now.", avatar: "HM" },
];

export const DEFAULT_SETTINGS: SiteSettings = {
  brand: {
    name: "OREZY ACCESSORIES",
    slogan: "Style • Trend • Elegance",
    description: "A luxury accessories boutique offering considered pieces for the modern wardrobe.",
  },
  contact: {
    whatsapp: "+2348163607805",
    phone: "+2348163607805",
    email: "",
    address: "",
    hours: "Monday – Sunday 10:00 PM – 10:00 AM",
    mapEmbedUrl: "",
  },
  socials: {
    instagram: "",
    facebook: "",
    tiktok: "",
    whatsapp: "https://wa.me/2348163607805",
    youtube: "",
  },
  banners: [
    {
      id: "hero-1",
      eyebrow: "The New Collection",
      title: "Discover Your Signature Style.",
      subtitle: "Elevate your everyday look with accessories that define elegance.",
      image: img("photo-1539109136881-3be0616acf4b", 1800),
      ctaLabel: "Shop Now",
      ctaHref: "/shop",
    },
    {
      id: "hero-2",
      eyebrow: "Crafted to Be Remembered",
      title: "The Art of Finishing Touches.",
      subtitle: "Hand-selected pieces in leather, gold and light — made to outlast the season.",
      image: img("photo-1483985988355-763728e1935b", 1800),
      ctaLabel: "Explore Collections",
      ctaHref: "/shop#categories",
    },
    {
      id: "hero-3",
      eyebrow: "OREZY Signature",
      title: "Elegance, Always.",
      subtitle: "From the first glance to the final detail, make every moment unmistakably yours.",
      image: img("photo-1490481651871-ab68de25d43d", 1800),
      ctaLabel: "Shop Now",
      ctaHref: "/shop",
    },
  ],
  promotion: {
    active: true,
    label: "Limited-time offering",
    title: "A Little More Luxury.",
    description: "Selected signature pieces are now available at special prices. Discover the edit.",
    code: "OREZY",
  },
  gallery: [
    { image: img("photo-1584917865442-de89df76afd3", 700), caption: "The Aurelia Tote" },
    { image: img("photo-1523275335684-37898b6baf30", 700), caption: "Chrono Gold" },
    { image: img("photo-1611652022419-a9419f74343d", 700), caption: "Éclat Pendant" },
    { image: img("photo-1511499767150-a48a237f0083", 700), caption: "Vista Cat-Eye" },
    { image: img("photo-1529139574466-a303027c1d8b", 700), caption: "Satin Silk" },
    { image: img("photo-1483985988355-763728e1935b", 700), caption: "The Edit" },
  ],
  seo: {
    title: "OREZY ACCESSORIES | Style • Trend • Elegance",
    description: "Discover luxury handbags, watches, jewellery and accessories at OREZY ACCESSORIES. Elevate your everyday look.",
    keywords: "luxury accessories, handbags, watches, jewellery, sunglasses, OREZY",
  },
};
