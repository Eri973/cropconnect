export const farmers = [
    {
        id: 1,
        name: "Green Valley Farms",
        location: "Ibadan, Oyo",
        coords: [7.3775, 3.9470], // Approximate coordinates for Ibadan
        description: "Specializing in root crops and staples.",
        image: "https://images.unsplash.com/photo-1595855709940-5776ee4a4a1f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 2,
        name: "Sunny Side Orchard",
        location: "Jos, Plateau",
        coords: [9.8965, 8.8583], // Approximate coordinates for Jos
        description: "Fresh fruits and temperate crops.",
        image: "https://images.unsplash.com/photo-1621447504864-d8686e12698c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 3,
        name: "Niger Delta Coop",
        location: "Warri, Delta",
        coords: [5.5167, 5.7500], // Approximate coordinates for Warri
        description: "Fishery and palm oil production.",
        image: "https://images.unsplash.com/photo-1528659556157-1e5b17478d35?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 4,
        name: "Savannah Agro",
        location: "Kano, Kano",
        coords: [12.0022, 8.5920], // Approximate coordinates for Kano
        description: "Grains, livestock and cash crops.",
        image: "https://images.unsplash.com/photo-1473177027534-53d906e9abcf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 5,
        name: "Surulere Urban Greens",
        location: "Surulere, Lagos",
        coords: [6.5000, 3.3500],
        crops: ["Lettuce", "Kale", "Cherry Tomatoes"],
        description: "Hydroponic vegetables in the heart of Lagos.",
        image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 6,
        name: "Ikeja Poultry Hub",
        location: "Ikeja, Lagos",
        coords: [6.6018, 3.3515],
        crops: ["Eggs", "Chicken", "Turkey"],
        description: "Fresh eggs and poultry products.",
        image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 7,
        name: "Lekki Fish Farm",
        location: "Lekki, Lagos",
        coords: [6.4485, 3.5222],
        crops: ["Catfish", "Tilapia", "Snails"],
        description: "Premium catfish and tilapia from the Atlantic coast.",
        image: "https://images.unsplash.com/photo-1522880056973-2e21b777a82b?auto=format&fit=crop&q=80&w=800",
    }
];

export const products = [
    // Food Crops (Staples)
    { id: 101, farmerId: 1, name: "Cassava Tubers", price: 1500, unit: "bundle", category: "Food Crops", image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 102, farmerId: 1, name: "Yam (Puna)", price: 2500, unit: "tuber", category: "Food Crops", image: "https://images.unsplash.com/photo-1627308731388-348cd259e86c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" }, // Closest visual match
    { id: 103, farmerId: 4, name: "White Maize", price: 8000, unit: "bag", category: "Food Crops", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 104, farmerId: 4, name: "Local Rice (Ofada)", price: 35000, unit: "bag", category: "Food Crops", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 105, farmerId: 4, name: "Millet", price: 7000, unit: "bag", category: "Food Crops", image: "https://images.unsplash.com/photo-1644341935661-d77960de1321?auto=format&fit=crop&q=80&w=800" }, // Generic grain
    { id: 106, farmerId: 4, name: "Sorghum", price: 7500, unit: "bag", category: "Food Crops", image: "https://plus.unsplash.com/premium_photo-1675715843194-c148f936d013?auto=format&fit=crop&q=80&w=800" }, // Generic grain
    { id: 107, farmerId: 1, name: "Sweet Potatoes", price: 1200, unit: "basket", category: "Food Crops", image: "https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },

    // Vegetables
    { id: 201, farmerId: 1, name: "Fresh Okra", price: 500, unit: "basket", category: "Vegetables", image: "https://images.unsplash.com/photo-1469324707687-f20389ba6e2a?auto=format&fit=crop&q=80&w=800" },
    { id: 202, farmerId: 2, name: "Tomatoes", price: 3000, unit: "basket", category: "Vegetables", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 203, farmerId: 2, name: "Red Pepper (Rodo)", price: 1500, unit: "basket", category: "Vegetables", image: "https://images.unsplash.com/photo-1563865436750-77983196c342?auto=format&fit=crop&q=80&w=800" },
    { id: 204, farmerId: 4, name: "Red Onions", price: 2000, unit: "basket", category: "Vegetables", image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 205, farmerId: 1, name: "Spinach (Efo)", price: 300, unit: "bunch", category: "Vegetables", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 206, farmerId: 1, name: "Pumpkin Leaves (Ugu)", price: 400, unit: "bunch", category: "Vegetables", image: "https://images.unsplash.com/photo-1520624024316-24360e334360?auto=format&fit=crop&q=80&w=800" }, // Generic leafy green
    { id: 207, farmerId: 2, name: "Cabbage", price: 800, unit: "head", category: "Vegetables", image: "https://images.unsplash.com/photo-1611096739775-684f1816f561?auto=format&fit=crop&q=80&w=800" },
    { id: 208, farmerId: 2, name: "Carrots", price: 700, unit: "bunch", category: "Vegetables", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },

    // Fruits
    { id: 301, farmerId: 1, name: "Plantain", price: 2000, unit: "bunch", category: "Fruits", image: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 302, farmerId: 1, name: "Banana", price: 1000, unit: "bunch", category: "Fruits", image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 303, farmerId: 3, name: "Pineapple", price: 1200, unit: "each", category: "Fruits", image: "https://images.unsplash.com/photo-1589480612176-0bf7f3e5b30c?auto=format&fit=crop&q=80&w=800" },
    { id: 304, farmerId: 2, name: "Mango", price: 200, unit: "each", category: "Fruits", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 305, farmerId: 2, name: "Sweet Orange", price: 1500, unit: "basket", category: "Fruits", image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 306, farmerId: 1, name: "Pawpaw (Papaya)", price: 800, unit: "each", category: "Fruits", image: "https://images.unsplash.com/photo-1617117833203-c91b44784776?auto=format&fit=crop&q=80&w=800" },
    { id: 307, farmerId: 4, name: "Watermelon", price: 1800, unit: "large", category: "Fruits", image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&q=80&w=800" },
    { id: 308, farmerId: 1, name: "Guava", price: 1000, unit: "basket", category: "Fruits", image: "https://images.unsplash.com/photo-1536511132770-e5058c734c56?auto=format&fit=crop&q=80&w=800" },

    // Cash Crops
    { id: 401, farmerId: 1, name: "Cocoa Beans", price: 50000, unit: "bag", category: "Cash Crops", image: "https://images.unsplash.com/photo-1587049457814-257a70a80e15?auto=format&fit=crop&q=80&w=800" },
    { id: 402, farmerId: 3, name: "Palm Oil", price: 12000, unit: "25L Keg", category: "Cash Crops", image: "https://images.unsplash.com/photo-1628766723225-b461872111d4?auto=format&fit=crop&q=80&w=800" },
    { id: 403, farmerId: 4, name: "Shelled Groundnuts", price: 15000, unit: "bag", category: "Cash Crops", image: "https://images.unsplash.com/photo-1621538969411-cf624c803f26?auto=format&fit=crop&q=80&w=800" },
    { id: 404, farmerId: 4, name: "Cotton", price: 25000, unit: "bale", category: "Cash Crops", image: "https://images.unsplash.com/photo-1606821210214-7276d337d19a?auto=format&fit=crop&q=80&w=800" },
    { id: 405, farmerId: 3, name: "Raw Rubber", price: 40000, unit: "lump", category: "Cash Crops", image: "https://images.unsplash.com/photo-1588663806114-c13632abbea9?auto=format&fit=crop&q=80&w=800" }, // Generic texture
    { id: 406, farmerId: 4, name: "Sesame Seeds", price: 30000, unit: "bag", category: "Cash Crops", image: "https://images.unsplash.com/photo-1605307779375-7b58702c2d28?auto=format&fit=crop&q=80&w=800" },
    { id: 407, farmerId: 4, name: "Shea Nuts", price: 18000, unit: "bag", category: "Cash Crops", image: "https://images.unsplash.com/photo-1627931307612-421f00845a7c?auto=format&fit=crop&q=80&w=800" },
    { id: 408, farmerId: 4, name: "Sugarcane", price: 500, unit: "stalk", category: "Cash Crops", image: "https://images.unsplash.com/photo-1658428131346-6bf512061690?auto=format&fit=crop&q=80&w=800" },

    // Spices & Others
    { id: 501, farmerId: 4, name: "Ginger", price: 3000, unit: "basket", category: "Spices & Others", image: "https://images.unsplash.com/photo-1615485925694-a69ea5bd9354?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 502, farmerId: 4, name: "Garlic", price: 2500, unit: "basket", category: "Spices & Others", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 503, farmerId: 4, name: "Turmeric", price: 3500, unit: "basket", category: "Spices & Others", image: "https://images.unsplash.com/photo-1615485290141-2d9326343360?auto=format&fit=crop&q=80&w=800" },
    { id: 504, farmerId: 3, name: "Cloves", price: 5000, unit: "measure", category: "Spices & Others", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800" },
    { id: 505, farmerId: 1, name: "Cocoa Yam", price: 4000, unit: "basket", category: "Spices & Others", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Taro_corms_small.jpg/640px-Taro_corms_small.jpg" }, // Wiki fallback or generic root
    { id: 506, farmerId: 4, name: "Soybeans", price: 12000, unit: "bag", category: "Spices & Others", image: "https://images.unsplash.com/photo-1599587424699-28198bad5d1e?auto=format&fit=crop&q=80&w=800" },

    // Livestock
    { id: 601, farmerId: 4, name: "Live Chicken (Broiler)", price: 4000, unit: "each", category: "Livestock", image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=800" },
    { id: 602, farmerId: 4, name: "Goat", price: 25000, unit: "each", category: "Livestock", image: "https://images.unsplash.com/photo-1560706248-8df38593452b?auto=format&fit=crop&q=80&w=800" },
    { id: 603, farmerId: 4, name: "Ram", price: 50000, unit: "each", category: "Livestock", image: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&q=80&w=800" },
    { id: 604, farmerId: 4, name: "Catfish (Fresh)", price: 1200, unit: "kg", category: "Livestock", image: "https://images.unsplash.com/photo-1522880056973-2e21b777a82b?auto=format&fit=crop&q=80&w=800" }, // Generic fish
    { id: 605, farmerId: 3, name: "Tilapia", price: 1000, unit: "kg", category: "Livestock", image: "https://images.unsplash.com/photo-1551842918-6ad5ec900994?auto=format&fit=crop&q=80&w=800" },

    // New Lagos Farmers Products
    { id: 701, farmerId: 5, name: "Urban Lettuce", price: 800, unit: "bunch", category: "Vegetables", image: "https://images.unsplash.com/photo-1622206141580-579f30277ec9?auto=format&fit=crop&q=80&w=800" },
    { id: 702, farmerId: 5, name: "Cherry Tomatoes", price: 1200, unit: "basket", category: "Vegetables", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800" },
    { id: 801, farmerId: 6, name: "Farm Fresh Eggs", price: 4500, unit: "crate", category: "Livestock", image: "https://images.unsplash.com/photo-1582722872445-44ad5c78202d?auto=format&fit=crop&q=80&w=800" },
    { id: 802, farmerId: 6, name: "Whole Chicken", price: 5500, unit: "each", category: "Livestock", image: "https://images.unsplash.com/photo-1587593817658-00aa2da69329?auto=format&fit=crop&q=80&w=800" },
    { id: 901, farmerId: 7, name: "Fresh Atlantic Catfish", price: 1800, unit: "kg", category: "Livestock", image: "https://images.unsplash.com/photo-1522880056973-2e21b777a82b?auto=format&fit=crop&q=80&w=800" },
    { id: 902, farmerId: 7, name: "Large Tilapia", price: 1500, unit: "kg", category: "Livestock", image: "https://images.unsplash.com/photo-1551842918-6ad5ec900994?auto=format&fit=crop&q=80&w=800" },
];
