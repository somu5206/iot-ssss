/* ==========================================================================
   SMART HOME – Frontend Application Logic (LocalStorage Powered)
   ========================================================================== */

const STORAGE_KEYS = {
  PROPERTIES: "smarthome_properties_v1",
  FAVORITES: "smarthome_favorites_v1",
  BOOKINGS: "smarthome_bookings_v1",
  THEME: "smarthome_theme_v1"
};

const FALLBACK_IMG = "assets/images/fallback-house.svg";

const GALLERY_INTERIORS = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80"
];

const DEFAULT_PROPERTIES = [
  {
    id: 1,
    name: "Emerald Crest Luxury Villa",
    location: "Yelahanka, Bengaluru",
    city: "Bengaluru",
    area: "Yelahanka",
    address: "Plot 14, Jakkur Plantation Road, Yelahanka, Bengaluru 560064",
    rent: 42000,
    bhk: 4,
    bathrooms: 4,
    sqft: 2850,
    type: "Villa",
    furnishing: "Fully Furnished",
    category: "Luxury Villas",
    owner: "Vikramaditya Rao",
    ownerPhone: "+91 98450 11223",
    lat: 13.1007,
    lng: 77.5963,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[0],
      GALLERY_INTERIORS[1]
    ],
    amenities: ["Private Garden", "Smart Lock", "2 Car Parking", "Solar Backup", "Clubhouse"],
    description: "Sun-drenched 4 BHK architectural villa in Yelahanka with double-height living room, landscaped courtyard, and smart home automation.",
    createdAt: 1733100000018
  },
  {
    id: 2,
    name: "Skyline Palm Residences",
    location: "Yelahanka, Bengaluru",
    city: "Bengaluru",
    area: "Yelahanka",
    address: "4th Cross, Yelahanka New Town, Bengaluru 560064",
    rent: 19500,
    bhk: 2,
    bathrooms: 2,
    sqft: 1240,
    type: "Apartment",
    furnishing: "Semi Furnished",
    category: "Modern Apartments",
    owner: "Meenakshi Iyer",
    ownerPhone: "+91 98451 22334",
    lat: 13.0975,
    lng: 77.5842,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[2],
      GALLERY_INTERIORS[3]
    ],
    amenities: ["Gym", "24/7 Security", "Covered Parking", "Power Backup", "Balcony"],
    description: "Contemporary 2 BHK apartment overlooking Yelahanka Lake with modular kitchen, wardrobes, and spacious sunset balcony.",
    createdAt: 1733100000017
  },
  {
    id: 3,
    name: "The Verandah Tech Suites",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    area: "Whitefield",
    address: "ITPL Main Road, Brookefield, Whitefield, Bengaluru 560066",
    rent: 34000,
    bhk: 3,
    bathrooms: 3,
    sqft: 1780,
    type: "Apartment",
    furnishing: "Fully Furnished",
    category: "Fully Furnished Flats",
    owner: "Arjun Deshmukh",
    ownerPhone: "+91 98801 33445",
    lat: 12.9698,
    lng: 77.7499,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[0],
      GALLERY_INTERIORS[2]
    ],
    amenities: ["Swimming Pool", "Co-Working Lounge", "EV Charging", "Wi-Fi Ready", "AC"],
    description: "Designer 3 BHK residence tailored for tech professionals near ITPL, featuring ergonomic work-from-home nook and Italian kitchen.",
    createdAt: 1733100000016
  },
  {
    id: 4,
    name: "Oakwood Courtyard Home",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    area: "Whitefield",
    address: "2nd Main, Palm Meadows Enclave, Whitefield, Bengaluru 560066",
    rent: 48000,
    bhk: 4,
    bathrooms: 4,
    sqft: 3100,
    type: "Villa",
    furnishing: "Fully Furnished",
    category: "Luxury Villas",
    owner: "Kavitha Menon",
    ownerPhone: "+91 99001 44556",
    lat: 12.9585,
    lng: 77.7412,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[1],
      GALLERY_INTERIORS[3]
    ],
    amenities: ["Private Lawn", "Home Theatre", "24/7 Concierge", "Gated Community", "Pet Friendly"],
    description: "Ultra-spacious gated villa with manicured lawn, skylights, and resort-grade community amenities in Whitefield.",
    createdAt: 1733100000015
  },
  {
    id: 5,
    name: "Silicon Edge Studio Flat",
    location: "Electronic City, Bengaluru",
    city: "Bengaluru",
    area: "Electronic City",
    address: "Phase 1, Neeladri Nagar, Electronic City, Bengaluru 560100",
    rent: 12500,
    bhk: 1,
    bathrooms: 1,
    sqft: 680,
    type: "Apartment",
    furnishing: "Fully Furnished",
    category: "Budget Rental Homes",
    owner: "Suresh Babu",
    ownerPhone: "+91 97400 55667",
    lat: 12.8452,
    lng: 77.6602,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[0],
      GALLERY_INTERIORS[3]
    ],
    amenities: ["Lift", "CCTV", "High-Speed Fiber", "Two-Wheeler Parking"],
    description: "Smart, budget-friendly 1 BHK apartment minutes from Infosys and Wipro campuses with complete furnishing.",
    createdAt: 1733100000014
  },
  {
    id: 6,
    name: "Lakeside Breeze Residence",
    location: "Hebbal, Bengaluru",
    city: "Bengaluru",
    area: "Hebbal",
    address: "Outer Ring Road, Manyata Tech Park Vicinity, Hebbal, Bengaluru 560024",
    rent: 28000,
    bhk: 3,
    bathrooms: 2,
    sqft: 1620,
    type: "Apartment",
    furnishing: "Semi Furnished",
    category: "Family Homes",
    owner: "Nandini Hegde",
    ownerPhone: "+91 98440 66778",
    lat: 13.0354,
    lng: 77.5988,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[1],
      GALLERY_INTERIORS[2]
    ],
    amenities: ["Lake View", "Jogging Track", "Kids Play Area", "Car Parking", "Intercom"],
    description: "Airy 3 BHK family apartment near Hebbal Lake and Manyata Tech Park with cross-ventilation and children's play park.",
    createdAt: 1733100000013
  },
  {
    id: 7,
    name: "Banyan Tree Independent House",
    location: "Jayanagar, Bengaluru",
    city: "Bengaluru",
    area: "Jayanagar",
    address: "4th Block, 11th Main Road, Jayanagar, Bengaluru 560011",
    rent: 36000,
    bhk: 3,
    bathrooms: 3,
    sqft: 2100,
    type: "Independent House",
    furnishing: "Semi Furnished",
    category: "Independent Houses",
    owner: "Prakash Murthy",
    ownerPhone: "+91 98452 77889",
    lat: 12.9299,
    lng: 77.5824,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[2],
      GALLERY_INTERIORS[0]
    ],
    amenities: ["Private Terrace", "Rainwater Harvesting", "Car Porch", "Teakwood Doors"],
    description: "Charming tree-lined independent house in Jayanagar 4th Block with private terrace garden and walkable metro access.",
    createdAt: 1733100000012
  },
  {
    id: 8,
    name: "100ft Loft Luxury Flat",
    location: "Indiranagar, Bengaluru",
    city: "Bengaluru",
    area: "Indiranagar",
    address: "12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    rent: 45000,
    bhk: 2,
    bathrooms: 2,
    sqft: 1450,
    type: "Apartment",
    furnishing: "Fully Furnished",
    category: "Fully Furnished Flats",
    owner: "Rhea Kapoor",
    ownerPhone: "+91 99800 88990",
    lat: 12.9719,
    lng: 77.6412,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[0],
      GALLERY_INTERIORS[1]
    ],
    amenities: ["Designer Interiors", "Smart TV", "Balcony Bar", "Concierge", "Metro 300m"],
    description: "Boutique loft-style 2 BHK in the heart of Indiranagar, steps from cafes, metro station, and artisanal bakeries.",
    createdAt: 1733100000011
  },
  {
    id: 9,
    name: "Royal Heritage Garden House",
    location: "Mysuru, Karnataka",
    city: "Mysuru",
    area: "Mysuru",
    address: "Gokulam 3rd Stage, Contour Road, Mysuru 570002",
    rent: 21000,
    bhk: 3,
    bathrooms: 2,
    sqft: 1850,
    type: "Independent House",
    furnishing: "Semi Furnished",
    category: "Independent Houses",
    owner: "Siddharth Urs",
    ownerPhone: "+91 94480 99001",
    lat: 12.3237,
    lng: 76.6254,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[3],
      GALLERY_INTERIORS[1]
    ],
    amenities: ["Mango Orchard Yard", "Solar Water Heater", "Covered Garage", "Quiet Street"],
    description: "Serene 3 BHK independent home in Gokulam, Mysuru featuring red-oxide veranda, garden space, and yoga-friendly terrace.",
    createdAt: 1733100000010
  },
  {
    id: 10,
    name: "Chamundi View Haven",
    location: "Mysuru, Karnataka",
    city: "Mysuru",
    area: "Mysuru",
    address: "Vijayanagar 2nd Stage, High Tension Road, Mysuru 570017",
    rent: 14000,
    bhk: 2,
    bathrooms: 2,
    sqft: 1120,
    type: "Apartment",
    furnishing: "Unfurnished",
    category: "Budget Rental Homes",
    owner: "Deepa Gowda",
    ownerPhone: "+91 94481 10203",
    lat: 12.3316,
    lng: 76.6122,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[2],
      GALLERY_INTERIORS[3]
    ],
    amenities: ["Hill View", "Lift", "24h Water", "Parking"],
    description: "Clean, peaceful 2 BHK apartment in Vijayanagar, Mysuru with unobstructed views toward Chamundi Hills.",
    createdAt: 1733100000009
  },
  {
    id: 11,
    name: "Marina Breeze Seafront Flat",
    location: "Adyar, Chennai",
    city: "Chennai",
    area: "Chennai",
    address: "Besant Avenue Road, Adyar, Chennai 600020",
    rent: 32000,
    bhk: 3,
    bathrooms: 3,
    sqft: 1690,
    type: "Apartment",
    furnishing: "Fully Furnished",
    category: "Modern Apartments",
    owner: "Karthik Subramanian",
    ownerPhone: "+91 98400 20304",
    lat: 13.0012,
    lng: 80.2565,
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[0],
      GALLERY_INTERIORS[2]
    ],
    amenities: ["Sea Breeze Balcony", "AC in All Rooms", "Gym", "Generator Backup"],
    description: "Coastal-chic 3 BHK apartment in Adyar, Chennai just 5 minutes from Elliot's Beach with airy interiors.",
    createdAt: 1733100000008
  },
  {
    id: 12,
    name: "OMR Coral Villa",
    location: "OMR, Chennai",
    city: "Chennai",
    area: "Chennai",
    address: "Sholinganallur, Old Mahabalipuram Road, Chennai 600119",
    rent: 52000,
    bhk: 4,
    bathrooms: 4,
    sqft: 3200,
    type: "Villa",
    furnishing: "Fully Furnished",
    category: "Luxury Villas",
    owner: "Lakshmi Narayanan",
    ownerPhone: "+91 98401 30405",
    lat: 12.901,
    lng: 80.2279,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[1],
      GALLERY_INTERIORS[3]
    ],
    amenities: ["Plunge Pool", "Clubhouse", "Smart Security", "2 Covered Parks"],
    description: "Contemporary 4 BHK coastal villa along Chennai's IT corridor featuring private plunge pool and minimalist woodwork.",
    createdAt: 1733100000007
  },
  {
    id: 13,
    name: "Jubilee Crest Penthouse",
    location: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    area: "Hyderabad",
    address: "Road No. 45, Jubilee Hills, Hyderabad 500033",
    rent: 55000,
    bhk: 4,
    bathrooms: 4,
    sqft: 3400,
    type: "Villa",
    furnishing: "Fully Furnished",
    category: "Luxury Villas",
    owner: "Aditya Reddy",
    ownerPhone: "+91 98490 40506",
    lat: 17.4319,
    lng: 78.4071,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[0],
      GALLERY_INTERIORS[2]
    ],
    amenities: ["Sky Deck", "Home Automation", "Concierge", "Private Lift"],
    description: "Signature 4 BHK residence in Jubilee Hills with panoramic city skyline terrace and bespoke marble finishes.",
    createdAt: 1733100000006
  },
  {
    id: 14,
    name: "HITEC Horizon Smart Flat",
    location: "Gachibowli, Hyderabad",
    city: "Hyderabad",
    area: "Hyderabad",
    address: "Financial District, Gachibowli, Hyderabad 500032",
    rent: 26500,
    bhk: 2,
    bathrooms: 2,
    sqft: 1320,
    type: "Apartment",
    furnishing: "Fully Furnished",
    category: "Fully Furnished Flats",
    owner: "Sneha Rao",
    ownerPhone: "+91 98491 50607",
    lat: 17.4401,
    lng: 78.3489,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[1],
      GALLERY_INTERIORS[3]
    ],
    amenities: ["Swimming Pool", "Shuttle to HITEC", "Gym", "Smart Door"],
    description: "Move-in ready 2 BHK smart apartment in Gachibowli with workstation setup and resort clubhouse access.",
    createdAt: 1733100000005
  },
  {
    id: 15,
    name: "Cedar Park Family Home",
    location: "Yelahanka, Bengaluru",
    city: "Bengaluru",
    area: "Yelahanka",
    address: "Attur Layout, Yelahanka, Bengaluru 560064",
    rent: 15500,
    bhk: 2,
    bathrooms: 2,
    sqft: 1100,
    type: "Independent House",
    furnishing: "Unfurnished",
    category: "Family Homes",
    owner: "Mohan Krishna",
    ownerPhone: "+91 98455 60708",
    lat: 13.1082,
    lng: 77.5758,
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[2],
      GALLERY_INTERIORS[0]
    ],
    amenities: ["Vastu Compliant", "24h Cauvery Water", "Covered Parking", "Near School"],
    description: "Bright, well-ventilated 2 BHK independent ground-floor home in quiet Yelahanka residential enclave.",
    createdAt: 1733100000004
  },
  {
    id: 16,
    name: "Metroline Budget Nest",
    location: "Bengaluru",
    city: "Bengaluru",
    area: "Bengaluru",
    address: "Rajajinagar 2nd Block, Bengaluru 560010",
    rent: 11000,
    bhk: 1,
    bathrooms: 1,
    sqft: 620,
    type: "Apartment",
    furnishing: "Semi Furnished",
    category: "Budget Rental Homes",
    owner: "Harish Shetty",
    ownerPhone: "+91 99002 70809",
    lat: 12.9982,
    lng: 77.553,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[3],
      GALLERY_INTERIORS[1]
    ],
    amenities: ["Metro 400m", "Modular Kitchen", "24/7 Water", "CCTV"],
    description: "Affordable 1 BHK flat in central-west Bengaluru with quick Green Line Metro connectivity.",
    createdAt: 1733100000003
  },
  {
    id: 17,
    name: "Greenwood Terrace Villa",
    location: "Hebbal, Bengaluru",
    city: "Bengaluru",
    area: "Hebbal",
    address: "Sahakara Nagar, Hebbal, Bengaluru 560092",
    rent: 39000,
    bhk: 3,
    bathrooms: 3,
    sqft: 2350,
    type: "Independent House",
    furnishing: "Fully Furnished",
    category: "Family Homes",
    owner: "Sanjay Kulkarni",
    ownerPhone: "+91 98459 80910",
    lat: 13.0623,
    lng: 77.5871,
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[0],
      GALLERY_INTERIORS[3]
    ],
    amenities: ["Rooftop Pergola", "2 Car Garage", "Inverter Backup", "Modular Kitchen"],
    description: "Elegant duplex independent home in Sahakara Nagar with rooftop pergola and easy airport highway access.",
    createdAt: 1733100000002
  },
  {
    id: 18,
    name: "Velachery Urban Suites",
    location: "Velachery, Chennai",
    city: "Chennai",
    area: "Chennai",
    address: "100 Feet Bypass Road, Velachery, Chennai 600042",
    rent: 18500,
    bhk: 2,
    bathrooms: 2,
    sqft: 1180,
    type: "Apartment",
    furnishing: "Semi Furnished",
    category: "Modern Apartments",
    owner: "Priya Venkatesh",
    ownerPhone: "+91 98408 91011",
    lat: 12.9815,
    lng: 80.218,
    image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=900&q=80",
      GALLERY_INTERIORS[2],
      GALLERY_INTERIORS[1]
    ],
    amenities: ["Mall 500m", "Lift", "Covered Parking", "Security"],
    description: "Modern 2 BHK apartment in Velachery close to Phoenix Marketcity and MRTS station.",
    createdAt: 1733100000001
  }
];

const SUPPORTED_LOCATIONS = [
  "Bengaluru",
  "Yelahanka",
  "Whitefield",
  "Electronic City",
  "Hebbal",
  "Jayanagar",
  "Indiranagar",
  "Mysuru",
  "Chennai",
  "Hyderabad"
];

/* ==========================================================================
   Data Helpers (LocalStorage)
   ========================================================================== */
function getProperties() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(DEFAULT_PROPERTIES));
      return [...DEFAULT_PROPERTIES];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_PROPERTIES];
  } catch {
    return [...DEFAULT_PROPERTIES];
  }
}

function saveProperties(list) {
  localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(list));
}

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES)) || [];
  } catch {
    return [];
  }
}

function saveFavorites(ids) {
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(ids));
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS)) || [];
  } catch {
    return [];
  }
}

function saveBookings(list) {
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(list));
}

function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast ${type === "error" ? "error" : ""}`;
  toast.innerHTML = `
    <i class="fa-solid ${type === "error" ? "fa-circle-exclamation" : "fa-circle-check"}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ==========================================================================
   Theme Toggle & Common UI
   ========================================================================== */
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  document.documentElement.setAttribute("data-theme", saved);
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  const updateIcon = (theme) => {
    toggleBtn.innerHTML = theme === "dark"
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  };
  updateIcon(saved);

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEYS.THEME, next);
    updateIcon(next);
  });
}

function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  window.addEventListener("load", () => {
    setTimeout(() => preloader.classList.add("hidden"), 350);
  });
  setTimeout(() => preloader.classList.add("hidden"), 1500);
}

function initNavbarAndScroll() {
  const navbar = document.getElementById("navbar");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const backToTop = document.getElementById("backToTopBtn");
  const heroBg = document.getElementById("heroBg");

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 40);
    if (backToTop) backToTop.classList.toggle("visible", y > 420);
    if (heroBg && y < 900) {
      heroBg.style.transform = `translateY(${y * 0.22}px) scale(1.06)`;
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // Scroll reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
}

function initCounters() {
  const counters = document.querySelectorAll(".counter");
  counters.forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString("en-IN") + suffix;
        clearInterval(timer);
      } else {
        el.textContent = current.toLocaleString("en-IN") + suffix;
      }
    }, 28);
  });
}

/* ==========================================================================
   Homepage State & Rendering
   ========================================================================== */
const state = {
  locationQuery: "",
  filterLocation: "all",
  filterPrice: "all",
  minRent: null,
  maxRent: null,
  filterBhk: "all",
  filterType: "all",
  filterFurnishing: "all",
  category: "all",
  favoritesOnly: false,
  sortBy: "newest"
};

let leafletMap = null;
let mapMarkersLayer = null;
let mapSearchAreaLayer = null;

// User-provided Google Maps embed centre for the Yelahanka rental search area.
const RENTAL_SEARCH_AREA = {
  name: "Yelahanka House Rental Search Area",
  lat: 13.11539779082298,
  lng: 77.61924409644492,
  directionsUrl: "https://maps.app.goo.gl/8UkBNTnaUxuN2DCP6"
};

function updateFavBadge() {
  const badge = document.getElementById("favCountBadge");
  if (badge) badge.textContent = String(getFavorites().length);
}

function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx > -1) {
    favs.splice(idx, 1);
    showToast("Removed from saved favorites.");
  } else {
    favs.push(id);
    showToast("Saved to your favorite properties!");
  }
  saveFavorites(favs);
  updateFavBadge();
  renderProperties();
}

function getFilteredProperties() {
  let list = getProperties();
  const favs = getFavorites();

  if (state.favoritesOnly) {
    list = list.filter((p) => favs.includes(p.id));
  }

  // Location text search
  if (state.locationQuery.trim()) {
    const q = state.locationQuery.trim().toLowerCase();
    list = list.filter((p) => {
      const hay = `${p.location} ${p.city} ${p.area} ${p.address} ${p.name}`.toLowerCase();
      return hay.includes(q);
    });
  }

  // Location dropdown
  if (state.filterLocation !== "all") {
    const loc = state.filterLocation.toLowerCase();
    list = list.filter(
      (p) =>
        p.location.toLowerCase().includes(loc) ||
        p.city.toLowerCase().includes(loc) ||
        p.area.toLowerCase().includes(loc)
    );
  }

  // Price dropdown or Search Min/Max
  if (state.filterPrice !== "all") {
    const [minP, maxP] = state.filterPrice.split("-").map(Number);
    list = list.filter((p) => p.rent >= minP && p.rent <= maxP);
  }
  if (state.minRent !== null && !Number.isNaN(state.minRent)) {
    list = list.filter((p) => p.rent >= state.minRent);
  }
  if (state.maxRent !== null && !Number.isNaN(state.maxRent)) {
    list = list.filter((p) => p.rent <= state.maxRent);
  }

  if (state.filterBhk !== "all") {
    list = list.filter((p) => Number(p.bhk) === Number(state.filterBhk));
  }

  if (state.filterType !== "all") {
    list = list.filter((p) => p.type === state.filterType);
  }

  if (state.filterFurnishing !== "all") {
    list = list.filter((p) => p.furnishing === state.filterFurnishing);
  }

  if (state.category !== "all") {
    list = list.filter((p) => p.category === state.category);
  }

  // Sorting
  if (state.sortBy === "price-asc") {
    list.sort((a, b) => a.rent - b.rent);
  } else if (state.sortBy === "price-desc") {
    list.sort((a, b) => b.rent - a.rent);
  } else {
    list.sort((a, b) => (b.createdAt || b.id) - (a.createdAt || a.id));
  }

  return list;
}

function attach3DTilt(card) {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((0.5 - y / rect.height)) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
}

function renderProperties() {
  const grid = document.getElementById("propertyGrid");
  const emptyState = document.getElementById("emptyState");
  const emptyMsg = document.getElementById("emptyStateMsg");
  const countEl = document.getElementById("resultsCount");
  if (!grid) return;

  const filtered = getFilteredProperties();
  const favs = getFavorites();

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "property" : "properties"}`;
  }

  grid.innerHTML = "";

  if (filtered.length === 0) {
    if (emptyState) {
      emptyState.hidden = false;
      if (emptyMsg && state.locationQuery) {
        emptyMsg.textContent = `No demo properties found for "${state.locationQuery}". Try Yelahanka, Whitefield, Indiranagar, Mysuru, Chennai, or Hyderabad.`;
      }
    }
    return;
  }

  if (emptyState) emptyState.hidden = true;

  filtered.forEach((prop) => {
    const isFav = favs.includes(prop.id);
    const card = document.createElement("article");
    card.className = "property-card";
    card.innerHTML = `
      <div class="property-media">
        <img src="${prop.image}" alt="${prop.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
        <div class="property-badges">
          <span class="badge-type">${prop.type}</span>
          <span class="badge-furnish">${prop.furnishing}</span>
        </div>
        <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${prop.id}" title="Save to Favorites" aria-label="Toggle favorite">
          <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
      </div>
      <div class="property-body">
        <div class="property-price-row">
          <div class="property-price">${formatINR(prop.rent)}<span>/month</span></div>
        </div>
        <h3 class="property-title">${prop.name}</h3>
        <p class="property-location"><i class="fa-solid fa-location-dot"></i> ${prop.location}</p>
        <div class="property-specs">
          <span><i class="fa-solid fa-bed"></i> ${prop.bhk} BHK</span>
          <span><i class="fa-solid fa-bath"></i> ${prop.bathrooms} Bath</span>
          <span><i class="fa-solid fa-ruler-combined"></i> ${prop.sqft} sq.ft</span>
        </div>
        <div class="property-actions">
          <button type="button" class="btn btn-primary btn-sm" data-details="${prop.id}">
            <i class="fa-regular fa-eye"></i> View Details
          </button>
          <a href="property-details.html?id=${prop.id}" class="btn btn-outline btn-sm" title="Open Full Page">
            <i class="fa-solid fa-up-right-from-square"></i>
          </a>
        </div>
      </div>
    `;

    card.querySelector("[data-fav]").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(prop.id);
    });

    card.querySelector("[data-details]").addEventListener("click", () => {
      openPropertyModal(prop.id);
    });

    attach3DTilt(card);
    grid.appendChild(card);
  });
}

/* ==========================================================================
   Property Details Modal
   ========================================================================== */
function openPropertyModal(id) {
  const modal = document.getElementById("propertyModal");
  const modalBody = document.getElementById("modalBody");
  if (!modal || !modalBody) return;

  const prop = getProperties().find((p) => p.id === Number(id));
  if (!prop) return;

  const gallery = prop.gallery && prop.gallery.length ? prop.gallery : [prop.image];

  modalBody.innerHTML = `
    <img id="modalMainImg" class="details-gallery-main" src="${gallery[0]}" alt="${prop.name}" onerror="this.src='${FALLBACK_IMG}'" />
    <div class="details-thumbs">
      ${gallery
        .map(
          (src, idx) =>
            `<img src="${src}" alt="Gallery ${idx + 1}" class="${idx === 0 ? "active" : ""}" onerror="this.src='${FALLBACK_IMG}'" />`
        )
        .join("")}
    </div>
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;align-items:flex-start;">
      <div>
        <span class="section-tag">${prop.type} • ${prop.furnishing}</span>
        <h2 id="modalTitle">${prop.name}</h2>
        <p class="property-location"><i class="fa-solid fa-location-dot"></i> ${prop.address || prop.location}</p>
      </div>
      <div class="property-price" style="font-size:1.7rem;">${formatINR(prop.rent)}<span>/month</span></div>
    </div>

    <div class="property-specs" style="margin-top:12px;">
      <span><i class="fa-solid fa-bed"></i> ${prop.bhk} BHK</span>
      <span><i class="fa-solid fa-bath"></i> ${prop.bathrooms} Bathrooms</span>
      <span><i class="fa-solid fa-ruler-combined"></i> ${prop.sqft} sq.ft</span>
    </div>

    <p style="color:var(--text-secondary);margin-bottom:14px;">${prop.description}</p>

    <h4>Amenities & Highlights</h4>
    <div class="amenities-chips">
      ${(prop.amenities || ["Power Backup", "Parking", "24/7 Water", "Security"])
        .map((a) => `<span class="amenity-chip"><i class="fa-solid fa-check"></i> ${a}</span>`)
        .join("")}
    </div>

    <div class="details-actions">
      <button type="button" class="btn btn-primary" id="modalBookBtn">
        <i class="fa-regular fa-calendar-check"></i> Book a Visit
      </button>
      <button type="button" class="btn btn-outline" id="modalContactBtn">
        <i class="fa-solid fa-phone"></i> Contact Owner (${prop.owner || "Host"})
      </button>
      <a href="property-details.html?id=${prop.id}" class="btn btn-ghost">
        Full Details Page <i class="fa-solid fa-arrow-right"></i>
      </a>
    </div>
  `;

  // Gallery switcher
  const mainImg = modalBody.querySelector("#modalMainImg");
  modalBody.querySelectorAll(".details-thumbs img").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.src;
      modalBody.querySelectorAll(".details-thumbs img").forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  modalBody.querySelector("#modalContactBtn").addEventListener("click", () => {
    showToast(`Owner: ${prop.owner || "Verified Host"} • ${prop.ownerPhone || "+91 98450 00000"}`);
  });

  modalBody.querySelector("#modalBookBtn").addEventListener("click", () => {
    modal.hidden = true;
    const bookSelect = document.getElementById("bookProperty");
    if (bookSelect) bookSelect.value = prop.name;
    document.getElementById("book-visit")?.scrollIntoView({ behavior: "smooth" });
  });

  modal.hidden = false;
}

function initModal() {
  const modal = document.getElementById("propertyModal");
  const closeBtn = document.getElementById("closeModalBtn");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", () => (modal.hidden = true));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) modal.hidden = true;
  });
}

/* ==========================================================================
   Smart Search & Autocomplete
   ========================================================================== */
function handleGoogleMapsInput(raw) {
  if (!raw.includes("http")) return raw;
  // Extract @lat,lng or /place/Name if full Google Maps URL
  const placeMatch = raw.match(/\/place\/([^/@]+)/);
  if (placeMatch && placeMatch[1]) {
    return decodeURIComponent(placeMatch[1].replace(/\+/g, " "));
  }
  if (raw.includes("maps.app.goo.gl") || raw.includes("goo.gl/maps")) {
    showToast(
      "Short Google Maps links cannot be expanded offline. Please type the area name (e.g. Yelahanka, Whitefield, Mysuru).",
      "error"
    );
    return "";
  }
  return raw;
}

function initSearchAndFilters() {
  const searchForm = document.getElementById("smartSearchForm");
  const searchLoc = document.getElementById("searchLocation");
  const suggestionsEl = document.getElementById("locationSuggestions");

  // Autocomplete
  if (searchLoc && suggestionsEl) {
    const getAllLocations = () => {
      const fromProps = getProperties().flatMap((p) => [p.area, p.city, p.location]);
      return [...new Set([...SUPPORTED_LOCATIONS, ...fromProps])].filter(Boolean);
    };

    searchLoc.addEventListener("input", () => {
      const val = searchLoc.value.trim().toLowerCase();
      if (!val) {
        suggestionsEl.hidden = true;
        return;
      }
      const matches = getAllLocations().filter((loc) => loc.toLowerCase().includes(val)).slice(0, 7);
      if (!matches.length) {
        suggestionsEl.hidden = true;
        return;
      }
      suggestionsEl.innerHTML = matches
        .map((m) => `<li><i class="fa-solid fa-location-dot"></i> ${m}</li>`)
        .join("");
      suggestionsEl.hidden = false;

      suggestionsEl.querySelectorAll("li").forEach((li) => {
        li.addEventListener("click", () => {
          searchLoc.value = li.textContent.trim();
          suggestionsEl.hidden = true;
        });
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".autocomplete-wrapper")) suggestionsEl.hidden = true;
    });
  }

  // Quick city chips
  document.querySelectorAll(".quick-city-chip, [data-footer-city]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const city = btn.dataset.city || btn.dataset.footerCity;
      if (searchLoc) searchLoc.value = city;
      state.locationQuery = city;
      state.filterLocation = "all";
      renderProperties();
      document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cleanedLoc = handleGoogleMapsInput(searchLoc.value.trim());
      if (searchLoc.value.includes("maps.app.goo.gl")) return;

      state.locationQuery = cleanedLoc;
      state.filterType = document.getElementById("searchType").value;
      const minVal = document.getElementById("searchMinRent").value;
      const maxVal = document.getElementById("searchMaxRent").value;
      state.minRent = minVal ? Number(minVal) : null;
      state.maxRent = maxVal ? Number(maxVal) : null;
      state.filterBhk = document.getElementById("searchBhk").value;

      // Sync filter dropdowns
      document.getElementById("filterType").value = state.filterType;
      document.getElementById("filterBhk").value = state.filterBhk;
      document.getElementById("filterLocation").value = "all";

      renderProperties();
      document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Advanced Filter Bar
  const bindSelect = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("change", () => {
      state[key] = el.value;
      if (key === "filterLocation" && el.value !== "all") {
        state.locationQuery = "";
        if (searchLoc) searchLoc.value = "";
      }
      renderProperties();
    });
  };

  bindSelect("filterLocation", "filterLocation");
  bindSelect("filterPrice", "filterPrice");
  bindSelect("filterBhk", "filterBhk");
  bindSelect("filterType", "filterType");
  bindSelect("filterFurnishing", "filterFurnishing");
  bindSelect("sortBy", "sortBy");

  // Category pills
  document.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.category = pill.dataset.category;
      renderProperties();
    });
  });

  // Favorites toggle
  const favToggleBtn = document.getElementById("toggleFavoritesOnly");
  const favNavBtn = document.getElementById("favNavBtn");
  const toggleFavMode = () => {
    state.favoritesOnly = !state.favoritesOnly;
    favToggleBtn?.classList.toggle("active", state.favoritesOnly);
    renderProperties();
  };
  favToggleBtn?.addEventListener("click", toggleFavMode);
  favNavBtn?.addEventListener("click", () => {
    state.favoritesOnly = true;
    favToggleBtn?.classList.add("active");
    renderProperties();
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  });

  // Reset filters
  const resetAll = () => {
    state.locationQuery = "";
    state.filterLocation = "all";
    state.filterPrice = "all";
    state.minRent = null;
    state.maxRent = null;
    state.filterBhk = "all";
    state.filterType = "all";
    state.filterFurnishing = "all";
    state.category = "all";
    state.favoritesOnly = false;
    state.sortBy = "newest";

    searchForm?.reset();
    ["filterLocation", "filterPrice", "filterBhk", "filterType", "filterFurnishing"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "all";
    });
    const sortEl = document.getElementById("sortBy");
    if (sortEl) sortEl.value = "newest";
    favToggleBtn?.classList.remove("active");
    document.querySelectorAll(".cat-pill").forEach((p, idx) => p.classList.toggle("active", idx === 0));
    renderProperties();
  };

  document.getElementById("resetFiltersBtn")?.addEventListener("click", resetAll);
  document.getElementById("emptyResetBtn")?.addEventListener("click", resetAll);
}

/* ==========================================================================
   Leaflet Map Discovery
   ========================================================================== */
function getSampleNearby(prop) {
  const area = prop.area || prop.city || "Local";
  return [
    { icon: "fa-school", label: `${area} International School`, dist: "0.8 km" },
    { icon: "fa-hospital", label: `${area} Multispecialty Hospital`, dist: "1.4 km" },
    { icon: "fa-bag-shopping", label: `${area} Central Mall`, dist: "1.9 km" },
    { icon: "fa-bus", label: `${area} Transit / Bus Stop`, dist: "0.4 km" },
    { icon: "fa-utensils", label: `Spice Courtyard & Cafes`, dist: "0.6 km" }
  ];
}

function selectMapProperty(propId, moveMap = true) {
  const props = getProperties();
  const prop = props.find((p) => p.id === Number(propId)) || props[0];
  if (!prop) return;

  const detailsBox = document.getElementById("selectedMapDetails");
  const nearbyList = document.getElementById("nearbyList");
  const selectEl = document.getElementById("mapPropertySelect");
  if (selectEl) selectEl.value = prop.id;

  if (detailsBox) {
    detailsBox.innerHTML = `
      <h4>${prop.name}</h4>
      <p><i class="fa-solid fa-location-dot"></i> ${prop.address || prop.location}</p>
      <strong style="color:var(--emerald-600);display:block;margin-top:6px;">${formatINR(prop.rent)} / month • ${prop.bhk} BHK</strong>
    `;
  }

  if (nearbyList) {
    nearbyList.innerHTML = getSampleNearby(prop)
      .map((n) => `<li><span><i class="fa-solid ${n.icon}"></i>${n.label}</span><strong>${n.dist}</strong></li>`)
      .join("");
  }

  const lat = Number(prop.lat);
  const lng = Number(prop.lng);
  if (moveMap && leafletMap && Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
    leafletMap.flyTo([lat, lng], 14, { duration: 0.9 });
  }
}

function showMapMessage(message, isError = false) {
  const mapEl = document.getElementById("leafletMap");
  if (!mapEl) return;
  let notice = document.getElementById("mapLoadMessage");
  if (!notice) {
    notice = document.createElement("div");
    notice.id = "mapLoadMessage";
    notice.style.cssText = "position:absolute;z-index:1000;left:16px;right:16px;top:16px;padding:12px 16px;border-radius:10px;background:#fff;color:#334155;box-shadow:0 4px 18px #0002;font:600 14px/1.4 system-ui;text-align:center;";
    mapEl.style.position = "relative";
    mapEl.appendChild(notice);
  }
  notice.textContent = message;
  notice.style.display = message ? "block" : "none";
  notice.style.borderLeft = isError ? "4px solid #ef4444" : "4px solid #10b981";
}

function loadLeafletLibrary() {
  if (window.L) return Promise.resolve();
  if (window.__smartHomeLeafletLoading) return window.__smartHomeLeafletLoading;

  window.__smartHomeLeafletLoading = new Promise((resolve, reject) => {
    const sources = [
      "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
      "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"
    ];
    const trySource = (index) => {
      if (window.L) return resolve();
      if (index >= sources.length) return reject(new Error("Leaflet could not be downloaded. Check your internet connection or CDN access."));
      const script = document.createElement("script");
      script.src = sources[index];
      script.async = true;
      script.onload = () => window.L ? resolve() : trySource(index + 1);
      script.onerror = () => trySource(index + 1);
      document.head.appendChild(script);
    };
    trySource(0);
  });
  return window.__smartHomeLeafletLoading;
}

async function initMapDiscovery() {
  const mapEl = document.getElementById("leafletMap");
  const selectEl = document.getElementById("mapPropertySelect");
  if (!mapEl) return;

  const props = getProperties();
  if (selectEl) {
    selectEl.innerHTML = props
      .map((p) => `<option value="${p.id}">${p.name} (${p.location})</option>`)
      .join("");
    if (!selectEl.dataset.mapBound) {
      selectEl.addEventListener("change", () => selectMapProperty(selectEl.value));
      selectEl.dataset.mapBound = "true";
    }
  }

  try {
    showMapMessage("Loading interactive map…");
    await loadLeafletLibrary();

    if (leafletMap) {
      leafletMap.invalidateSize();
      return;
    }

    leafletMap = L.map(mapEl, { scrollWheelZoom: false }).setView(
      [RENTAL_SEARCH_AREA.lat, RENTAL_SEARCH_AREA.lng], 14
    );
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(leafletMap);

    // Keep the requested Yelahanka search area separate from property markers.
    mapSearchAreaLayer = L.layerGroup().addTo(leafletMap);
    const searchAreaMarker = L.marker(
      [RENTAL_SEARCH_AREA.lat, RENTAL_SEARCH_AREA.lng],
      { title: RENTAL_SEARCH_AREA.name, alt: RENTAL_SEARCH_AREA.name }
    ).addTo(mapSearchAreaLayer);
    searchAreaMarker.bindPopup(
      `<strong>${RENTAL_SEARCH_AREA.name}</strong><br>Yelahanka, Bengaluru<br><a href="${RENTAL_SEARCH_AREA.directionsUrl}" target="_blank" rel="noopener noreferrer">Get directions in Google Maps</a>`
    );

    mapMarkersLayer = L.layerGroup().addTo(leafletMap);
    refreshMapMarkers();
    // Populate the property details without moving away from the requested Yelahanka map centre.
    if (props.length) selectMapProperty(props[0].id, false);
    showMapMessage("");
    setTimeout(() => leafletMap && leafletMap.invalidateSize(), 250);
    window.addEventListener("resize", () => leafletMap && leafletMap.invalidateSize());
  } catch (error) {
    console.error("SMART HOME map error:", error);
    showMapMessage("Map could not load. Please check your internet connection and refresh the page.", true);
  }
}

function refreshMapMarkers() {
  if (!mapMarkersLayer) return;
  mapMarkersLayer.clearLayers();
  getProperties().forEach((p) => {
    const lat = Number(p.lat);
    const lng = Number(p.lng);
    if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
      const marker = L.marker([lat, lng]).addTo(mapMarkersLayer);
      marker.bindPopup(`<strong>${p.name}</strong><br>${p.location}<br>${formatINR(p.rent)}/mo`);
      marker.on("click", () => selectMapProperty(p.id));
    }
  });
}

/* ==========================================================================
   Booking Form & Add Property Form
   ========================================================================== */
function populateBookingProperties() {
  const sel = document.getElementById("bookProperty");
  if (!sel) return;
  const props = getProperties();
  sel.innerHTML = props.map((p) => `<option value="${p.name}">${p.name} – ${p.location}</option>`).join("");
}

function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const confirmBox = document.getElementById("bookingConfirmation");
  const dateInput = document.getElementById("bookDate");
  if (!form) return;

  populateBookingProperties();
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bookName").value.trim();
    const mobile = document.getElementById("bookMobile").value.trim();
    const email = document.getElementById("bookEmail").value.trim();
    const propertyName = document.getElementById("bookProperty").value;
    const date = document.getElementById("bookDate").value;
    const time = document.getElementById("bookTime").value;

    if (!name || !/^\d{10}$/.test(mobile.replace(/\D/g, "").slice(-10)) || !email.includes("@") || !propertyName || !date || !time) {
      showToast("Please fill all booking fields with valid details (10-digit mobile & email).", "error");
      return;
    }

    const ref = "SH-" + Math.floor(100000 + Math.random() * 900000);
    const booking = {
      id: Date.now(),
      ref,
      name,
      mobile,
      email,
      propertyName,
      date,
      time,
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };

    const list = getBookings();
    list.unshift(booking);
    saveBookings(list);

    document.getElementById("bookingRefCode").textContent = ref;
    document.getElementById("bookingSummaryText").textContent =
      `${name}, your visit for "${propertyName}" is booked on ${date} (${time}).`;

    form.hidden = true;
    confirmBox.hidden = false;
    showToast(`Visit booked! Reference: ${ref}`);
  });

  document.getElementById("newBookingBtn")?.addEventListener("click", () => {
    form.reset();
    confirmBox.hidden = true;
    form.hidden = false;
  });
}

function initAddPropertyForm() {
  const form = document.getElementById("addPropertyForm");
  const fileInput = document.getElementById("propImageFile");
  const previewBox = document.getElementById("imagePreviewBox");
  const previewImg = document.getElementById("imagePreviewImg");
  if (!form) return;

  let uploadedImageData = "";

  fileInput?.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedImageData = reader.result;
      previewImg.src = uploadedImageData;
      previewBox.hidden = false;
    };
    reader.readAsDataURL(file);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const owner = document.getElementById("propOwner").value.trim();
    const name = document.getElementById("propTitle").value.trim();
    const location = document.getElementById("propLocation").value.trim();
    const rent = Number(document.getElementById("propRent").value);
    const bhk = Number(document.getElementById("propBhk").value);
    const bathrooms = Number(document.getElementById("propBathrooms").value);
    const sqft = Number(document.getElementById("propSqft").value);
    const type = document.getElementById("propType").value;
    const furnishing = document.getElementById("propFurnishing").value;
    const description = document.getElementById("propDescription").value.trim();

    if (!owner || !name || !location || !rent || !sqft || !description) {
      showToast("Please complete all required property fields.", "error");
      return;
    }

    const defaultImg = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80";
    const imgUrl = uploadedImageData || defaultImg;

    const newProp = {
      id: Date.now(),
      name,
      location,
      city: location.split(",").pop().trim(),
      area: location.split(",")[0].trim(),
      address: location,
      rent,
      bhk,
      bathrooms,
      sqft,
      type,
      furnishing,
      category: type === "Villa" ? "Luxury Villas" : type === "Independent House" ? "Independent Houses" : "Modern Apartments",
      owner,
      ownerPhone: "+91 98450 99999",
      lat: 12.9716 + (Math.random() - 0.5) * 0.08,
      lng: 77.5946 + (Math.random() - 0.5) * 0.08,
      image: imgUrl,
      gallery: [imgUrl, GALLERY_INTERIORS[0], GALLERY_INTERIORS[1]],
      amenities: ["Power Backup", "Parking", "24/7 Water", "Smart Security"],
      description,
      createdAt: Date.now()
    };

    const props = getProperties();
    props.unshift(newProp);
    saveProperties(props);

    uploadedImageData = "";
    if (previewBox) previewBox.hidden = true;
    form.reset();

    renderProperties();
    populateBookingProperties();
    refreshMapMarkers();
    showToast(`"${name}" is now live in the property collection!`);
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  });
}

function initContactAndNewsletter() {
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Subscribed to SMART HOME weekly rental alerts!");
    e.target.reset();
  });

  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Message sent! Our concierge team will reach out shortly.");
    e.target.reset();
  });
}

/* ==========================================================================
   Standalone Property Details Page Support (property-details.html)
   ========================================================================== */
function initStandaloneDetailsPage() {
  const container = document.getElementById("standaloneDetailsContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const props = getProperties();
  const prop = props.find((p) => p.id === id) || props[0];
  if (!prop) return;

  const gallery = prop.gallery && prop.gallery.length ? prop.gallery : [prop.image];
  container.innerHTML = `
    <div class="glass-panel" style="padding:28px;">
      <a href="index.html#properties" class="btn btn-outline btn-sm" style="margin-bottom:18px;">
        <i class="fa-solid fa-arrow-left"></i> Back to Properties
      </a>
      <img id="standaloneMainImg" class="details-gallery-main" src="${gallery[0]}" alt="${prop.name}" onerror="this.src='${FALLBACK_IMG}'" />
      <div class="details-thumbs">
        ${gallery.map((src, i) => `<img src="${src}" class="${i === 0 ? "active" : ""}" onerror="this.src='${FALLBACK_IMG}'" />`).join("")}
      </div>
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;align-items:center;">
        <div>
          <span class="section-tag">${prop.type} • ${prop.furnishing}</span>
          <h1>${prop.name}</h1>
          <p class="property-location"><i class="fa-solid fa-location-dot"></i> ${prop.address || prop.location}</p>
        </div>
        <div class="property-price" style="font-size:2rem;">${formatINR(prop.rent)}<span>/month</span></div>
      </div>

      <div class="property-specs" style="margin:18px 0;">
        <span><i class="fa-solid fa-bed"></i> ${prop.bhk} BHK</span>
        <span><i class="fa-solid fa-bath"></i> ${prop.bathrooms} Bathrooms</span>
        <span><i class="fa-solid fa-ruler-combined"></i> ${prop.sqft} sq.ft</span>
      </div>

      <p style="color:var(--text-secondary);margin-bottom:18px;">${prop.description}</p>
      <h3>Amenities</h3>
      <div class="amenities-chips">
        ${(prop.amenities || []).map((a) => `<span class="amenity-chip"><i class="fa-solid fa-check"></i> ${a}</span>`).join("")}
      </div>
      <div class="details-actions">
        <a href="index.html#book-visit" class="btn btn-primary btn-lg"><i class="fa-regular fa-calendar-check"></i> Book a Visit</a>
        <button type="button" class="btn btn-outline btn-lg" id="standaloneContactBtn"><i class="fa-solid fa-phone"></i> Contact Owner (${prop.owner || "Host"})</button>
      </div>
    </div>
  `;

  const mainImg = container.querySelector("#standaloneMainImg");
  container.querySelectorAll(".details-thumbs img").forEach((t) => {
    t.addEventListener("click", () => {
      mainImg.src = t.src;
      container.querySelectorAll(".details-thumbs img").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
    });
  });

  container.querySelector("#standaloneContactBtn")?.addEventListener("click", () => {
    showToast(`Owner: ${prop.owner || "Verified Host"} • ${prop.ownerPhone || "+91 98450 00000"}`);
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initTheme();
  initNavbarAndScroll();
  initCounters();
  updateFavBadge();

  if (document.getElementById("propertyGrid")) {
    renderProperties();
    initSearchAndFilters();
    initModal();
    initMapDiscovery();
    initBookingForm();
    initAddPropertyForm();
    initContactAndNewsletter();
  }

  initStandaloneDetailsPage();
});
