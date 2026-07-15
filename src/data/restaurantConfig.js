export const restaurant = {
  name: "Ember \u0026 Spice",
  tagline: "Modern Nigerian Small Plates",
  phone: "+234 812 345 6789",
  whatsappPhone: "2348123456789",
  email: "hello@embandspice.ng",
  address: "42 Adeola Odeku Street, Victoria Island, Lagos",
  mapQuery: "42 Adeola Odeku Street, Victoria Island, Lagos",
  hours: {
    weekday: "12:00 PM \u2013 11:00 PM",
    weekend: "12:00 PM \u2013 12:00 AM",
    sunday: "1:00 PM \u2013 10:00 PM",
  },
  social: {
    instagram: "https://instagram.com/embandspice",
    twitter: "https://twitter.com/embandspice",
    facebook: "https://facebook.com/embandspice",
    tiktok: "https://tiktok.com/@embandspice",
  },
  story: {
    founder: "Adaeze Okonkwo",
    founderTitle: "Head Chef \u0026 Founder",
    bio: "Adaeze grew up in her grandmother\'s kitchen in Enugu, where every meal was an event and every recipe carried a story. After training at Le Cordon Bleu and working in kitchens from Lagos to London, she returned home with a mission: to celebrate the depth and complexity of Nigerian cuisine through the lens of modern technique and bold presentation. Ember \u0026 Spice is the culmination of that journey \u2014 a place where suya meets fine dining, where jollof is treated with the reverence it deserves, and where every plate tells a story of where we come from and where we\'re going.",
    philosophy: "We source locally, grill over real fire, and refuse to dumb down our flavors for anyone. Our menu changes with the seasons and the mood of the market. Every dish is a conversation between tradition and innovation.",
  },
};

export const chefsPick = {
  id: "cp-1",
  name: "Smoked Jollof Rice",
  category: "Mains",
  price: 8500,
  description: "Our signature jollof \u2014 smoky, layered, and deeply satisfying. Cooked low and slow over charcoal with San Marzano tomatoes, roasted red peppers, and a blend of seven spices. Finished with a drizzle of house-made pepper oil and served with crispy plantain crisps.",
  story: "This dish is Adaeze\'s love letter to her grandmother\'s kitchen. She spent three years perfecting the smokiness \u2014 the exact moment when the rice catches the fire just right. It\'s the dish that put us on the map.",
  image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=1200&h=800&fit=crop",
  imageAlt: "Smoked jollof rice with pepper oil and plantain crisps",
};

export const menuCategories = [
  {
    id: "starters",
    name: "Starters",
    description: "Small plates to awaken the palate",
    imageBand: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1200&h=200&fit=crop",
    dishes: [
      { id: "s-1", name: "Suya-Spiced Calamari", description: "Crispy fried calamari tossed in our house suya spice blend, served with a cooling yaji mayo and charred lime.", price: 5200, tags: ["spicy"], image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=400&fit=crop", imageAlt: "Golden calamari rings dusted with suya spice" },
      { id: "s-2", name: "Puff Puff Bites", description: "Light, airy dough balls fried to golden perfection, dusted with cinnamon sugar and served with a dark chocolate dipping sauce.", price: 3500, tags: [], image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&h=400&fit=crop", imageAlt: "Golden puff puff balls with chocolate sauce" },
      { id: "s-3", name: "Grilled Snail Skewers", description: "Giant land snails marinated in a ginger-garlic-peri peri blend, grilled over open flame, served on a bed of pepper sauce.", price: 7800, tags: ["spicy", "chef-recommendation"], image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop", imageAlt: "Grilled snail skewers with pepper sauce" },
      { id: "s-4", name: "Nkwobi Bites", description: "Igbo-style spiced cow foot, slow-braised and finished with a rich palm oil sauce, garnished with utazi leaves.", price: 6500, tags: ["spicy"], image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop", imageAlt: "Nkwobi with palm oil sauce" },
      { id: "s-5", name: "Smoked Fish Tartare", description: "Hand-smoked mackerel diced fine, mixed with scotch bonnet, red onion, and a squeeze of calamansi, served on crispy plantain chips.", price: 5800, tags: ["spicy"], image: "https://images.unsplash.com/photo-1534604973900-c43fa9f5c3a7?w=600&h=400&fit=crop", imageAlt: "Smoked fish tartare on plantain chips" },
      { id: "s-6", name: "Pepper Soup Bites", description: "Crispy wonton parcels filled with tender goat meat and traditional pepper soup spices, served with a hot pepper soup broth for dipping.", price: 5500, tags: ["spicy", "chef-recommendation"], image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=400&fit=crop", imageAlt: "Pepper soup wonton bites" },
    ],
  },
  {
    id: "mains",
    name: "Mains",
    description: "The heart of the experience",
    imageBand: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=200&fit=crop",
    dishes: [
      { id: "m-1", name: "Grilled Croaker Fish", description: "Whole croaker fish marinated in a lemongrass-chili paste, grilled over charcoal, served with jollof rice and a fresh avocado salsa.", price: 12500, tags: ["chef-recommendation"], image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&h=400&fit=crop", imageAlt: "Whole grilled fish with jollof rice" },
      { id: "m-2", name: "Peppered Goat Meat", description: "Tender goat meat slow-cooked until falling off the bone, tossed in a fiery scotch bonnet and tomato stew, served with pounded yam.", price: 9800, tags: ["spicy"], image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop", imageAlt: "Peppered goat meat with pounded yam" },
      { id: "m-3", name: "Asun Stir-Fry Bowl", description: "Spicy diced goat peppered stir-fry with bell peppers, onions, and our signature spice mix, served over coconut rice.", price: 8900, tags: ["spicy"], image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=400&fit=crop", imageAlt: "Asun stir-fry bowl with coconut rice" },
      { id: "m-4", name: "Egusi Ravioli", description: "Handmade pasta parcels filled with ground egusi seeds and smoked fish, bathed in a rich spinach and palm oil broth.", price: 11000, tags: ["chef-recommendation"], image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&h=400&fit=crop", imageAlt: "Egusi ravioli in palm oil broth" },
      { id: "m-5", name: "Banga Stew Risotto", description: "Creamy arborio rice slow-cooked in a rich banga (palm fruit) broth, finished with periwinkle, scent leaf, and a drizzle of bleached palm oil.", price: 10500, tags: ["chef-recommendation"], image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=400&fit=crop", imageAlt: "Banga stew risotto with periwinkle" },
      { id: "m-6", name: "Fried Rice & Stew", description: "Nigerian-style fried rice loaded with mixed vegetables and smoky seasoning, topped with crispy fried chicken and a side of our house tomato stew.", price: 7500, tags: [], image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop", imageAlt: "Nigerian fried rice with fried chicken" },
    ],
  },
  {
    id: "grills",
    name: "Grills",
    description: "Fire-kissed and unforgettable",
    imageBand: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1200&h=200&fit=crop",
    dishes: [
      { id: "g-1", name: "Classic Suya Platter", description: "Generous skewers of thinly sliced beef, grilled over open flame and dusted with our house-ground yaji spice. Served with sliced onions, tomatoes, and fresh cabbage.", price: 7500, tags: ["spicy", "chef-recommendation"], image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop", imageAlt: "Classic beef suya skewers with onions" },
      { id: "g-2", name: "Chicken Thigh Skewers", description: "Marinated in a ginger-lemongrass-curry blend, grilled until the edges char and caramelize. Served with a peanut dipping sauce.", price: 6200, tags: [], image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&h=400&fit=crop", imageAlt: "Grilled chicken thigh skewers" },
      { id: "g-3", name: "King Prawns", description: "Jumbo prawns butterflied and grilled with garlic-herb butter, finished with a squeeze of fresh lemon and a sprinkle of chili flakes.", price: 14000, tags: [], image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&h=400&fit=crop", imageAlt: "Grilled king prawns with garlic butter" },
      { id: "g-4", name: "Mixed Grill Feast", description: "A generous sharing platter of suya beef, chicken, prawns, and plantain, served with three house sauces and jollof rice.", price: 18500, tags: ["chef-recommendation"], image: "https://images.unsplash.com/photo-1432139509613-5c4255a1d956?w=600&h=400&fit=crop", imageAlt: "Mixed grill platter with jollof rice" },
      { id: "g-5", name: "Grilled Turkey Wings", description: "Massive turkey wings marinated in a spicy ayamase-style marinade, slow-grilled over charcoal until the skin crackles. Served with yam fries.", price: 9500, tags: ["spicy"], image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&h=400&fit=crop", imageAlt: "Grilled turkey wings with yam fries" },
      { id: "g-6", name: "Catfish Pepper Soup Grill", description: "Whole catfish scored and grilled with a smoky pepper soup spice rub, served bubbling in a cast-iron skillet with fresh scent leaf.", price: 11000, tags: ["spicy", "chef-recommendation"], image: "https://images.unsplash.com/photo-1534604973900-c43fa9f5c3a7?w=600&h=400&fit=crop", imageAlt: "Grilled catfish in pepper soup" },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    description: "Sweet endings with a twist",
    imageBand: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&h=200&fit=crop",
    dishes: [
      { id: "d-1", name: "Chin Chin Parfait", description: "Layers of crunchy chin chin, vanilla bean custard, caramelized plantain, and a crown of whipped coconut cream.", price: 4800, tags: ["chef-recommendation"], image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop", imageAlt: "Chin chin parfait with whipped cream" },
      { id: "d-2", name: "Mango & Coconut Panna Cotta", description: "Silky coconut panna cotta topped with fresh Alphonso mango compote and a scattering of toasted coconut flakes.", price: 4200, tags: [], image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop", imageAlt: "Mango coconut panna cotta" },
      { id: "d-3", name: "Chocolate & Chili Tart", description: "A rich dark chocolate ganache tart with a subtle scotch bonnet kick, on a crumbly shortcrust base, dusted with gold.", price: 5500, tags: ["spicy"], image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=400&fit=crop", imageAlt: "Chocolate and chili tart" },
      { id: "d-4", name: "Kulikuli Crumble", description: "A warm crumble made with crushed kulikuli (groundnut cake) and brown sugar, served with a scoop of passion fruit ice cream.", price: 4500, tags: [], image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=400&fit=crop", imageAlt: "Kulikuli crumble with passion fruit ice cream" },
      { id: "d-5", name: "Hibiscus Crème Brûlée", description: "A silky zobo-infused custard with a caramelized sugar crust, garnished with dried hibiscus petals and a whisper of ginger.", price: 5000, tags: ["chef-recommendation"], image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=600&h=400&fit=crop", imageAlt: "Hibiscus creme brûlée" },
      { id: "d-6", name: "Fried Plantain Sundae", description: "Caramelized ripe plantain slices layered with vanilla ice cream, drizzled with honey and a sprinkle of crushed groundnuts.", price: 4000, tags: [], image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=400&fit=crop", imageAlt: "Fried plantain sundae" },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    description: "Refresh, unwind, celebrate",
    imageBand: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&h=200&fit=crop",
    dishes: [
      { id: "dr-1", name: "Zobo Spritz", description: "House-made hibiscus syrup with prosecco, a splash of elderflower, and fresh mint. Light, floral, and unmistakably Nigerian.", price: 4500, tags: [], image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&h=400&fit=crop", imageAlt: "Pink zobo spritz cocktail" },
      { id: "dr-2", name: "Chapman Royale", description: "The classic Nigerian cocktail elevated \u2014 Fanta, Sprite, Angostura bitters, cucumber ribbons, and a float of grenadine.", price: 3800, tags: [], image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&h=400&fit=crop", imageAlt: "Colorful Chapman cocktail" },
      { id: "dr-3", name: "Palm Wine Cooler", description: "Fresh palm wine chilled and served with a twist of ginger and lime. Traditional, refreshing, and naturally effervescent.", price: 3200, tags: [], image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&h=400&fit=crop", imageAlt: "Fresh palm wine in a glass" },
      { id: "dr-4", name: "Ginger Agbo Punch", description: "A bold non-alcoholic punch of freshly pressed ginger, clove, and agbo roots, served over crushed ice with a slice of bitter orange.", price: 2800, tags: [], image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&h=400&fit=crop", imageAlt: "Ginger agbo punch over ice" },
      { id: "dr-5", name: "Sobolo Sunset", description: "Dark hibiscus tea shaken with vodka, fresh lime, and a float of orange juice, creating a layered sunset effect in the glass.", price: 5000, tags: ["chef-recommendation"], image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&h=400&fit=crop", imageAlt: "Layered sobolo sunset cocktail" },
      { id: "dr-6", name: "Coconut Wara Cooler", description: "Fresh coconut water blended with vanilla, a squeeze of lime, and a dash of honey. Served in a chilled coconut shell.", price: 3000, tags: [], image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&h=400&fit=crop", imageAlt: "Coconut cooler in a coconut shell" },
    ],
  },
];

export const galleryImages = [
  { id: "gal-1", src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop", alt: "Restaurant interior with warm lighting", category: "interior" },
  { id: "gal-2", src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=1000&fit=crop", alt: "Beautifully plated dish", category: "food" },
  { id: "gal-3", src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop", alt: "Suya grilling over open flame", category: "kitchen" },
  { id: "gal-4", src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=800&fit=crop", alt: "Evening ambiance with candlelight", category: "interior" },
  { id: "gal-5", src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop", alt: "Chef preparing a plate", category: "kitchen" },
  { id: "gal-6", src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=1000&fit=crop", alt: "Signature cocktail being poured", category: "drinks" },
  { id: "gal-7", src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop", alt: "Peppered goat meat close-up", category: "food" },
  { id: "gal-8", src: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=800&h=800&fit=crop", alt: "Bar area with bottles", category: "interior" },
  { id: "gal-9", src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&h=1000&fit=crop", alt: "Outdoor seating area at dusk", category: "interior" },
  { id: "gal-10", src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop", alt: "Dessert presentation", category: "food" },
  { id: "gal-11", src: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=800&h=800&fit=crop", alt: "Team photo in the kitchen", category: "kitchen" },
  { id: "gal-12", src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop", alt: "Cocktail making at the bar", category: "drinks" },
];

export const testimonials = [
  { id: "t-1", text: "The suya platter at Ember \u0026 Spice is the best I have ever had. The spice blend is unreal.", author: "Chioma A.", rating: 5 },
  { id: "t-2", text: "Finally, a restaurant that takes jollof rice as seriously as I do. The smoked version is a masterpiece.", author: "Tunde M.", rating: 5 },
  { id: "t-3", text: "Great atmosphere, incredible food, and the Zobo Spritz is dangerously good. Our new date night spot.", author: "Femi \u0026 Ada B.", rating: 5 },
];
