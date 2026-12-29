// demos/rad.js
// Demo for RAD, Revive Auto Detailing (Karachi). Services, prices, warranties
// and opening hours are the ones on reviveautodetailing.pk on 29 Dec 2026.
// The jobs, customers and plates are made up.

import "../stone.css";

const FILES = "https://cdn.shopify.com/s/files/1/0823/9828/1957/files/";
const photo = (name, width) => `${FILES}${name}?width=${width}`;
const PHOTOS = {
  studio: "b0be0cc3-4fb4-4775-9c60-a7b1f64b7050.png",
  film: "SaveVid.Net_706483316_17966723517078672_7661059615161583245_n.jpg",
  cabin: "IMG20231101172719.jpg",
  bay: "400094796_206546052473770_6622437520898617435_n_edited.jpg",
};

const SIZES = ["Hatchback", "Sedan", "SUV", "XL SUV"];
const bySize = (...prices) => Object.fromEntries(SIZES.map((s, i) => [s, prices[i]]));

const service = (p, i) => ({
  brand: null, film_type: null, microns: null, material: null, durability: null, warranty: null,
  features: [], ratings: {}, credits: {}, base_price: 0, price_on_request: false, size_prices: {},
  panel_select: false, description: null, ...p, sort_order: i + 1,
});

const packages = [
  {
    id: "ppf_nar_classic", category: "PPF", brand: "Full body PPF", name: "NAR Classic 8.0 mil",
    size_prices: bySize(260000, 300000, 330000, 370000), warranty: "5 years", duration: "3 working days",
    panel_select: true, full_body: true, description: "The film most RAD customers choose.",
    features: ["Self-healing", "UV and water repellent", "GYEON coatings included"],
  },
  {
    id: "ppf_nar_premium", category: "PPF", brand: "Full body PPF", name: "NAR Premium 8.5 mil",
    size_prices: bySize(290000, 330000, 380000, 420000), warranty: "7 years", duration: "3 working days",
    panel_select: true, full_body: true, description: "The thickest film, with the longest warranty.",
    features: ["Self-healing", "UV and water repellent", "GYEON coatings included"],
  },
  {
    id: "ppf_crystalline", category: "PPF", brand: "Full body PPF", name: "Crystalline 7.9 mil",
    size_prices: bySize(200000, 240000, 250000, 320000), warranty: "3 years", duration: "3 working days",
    panel_select: true, full_body: true, description: "Full body cover at the lowest price.",
    features: ["Self-healing", "UV and water repellent", "GYEON coatings included"],
  },
  {
    id: "ppf_colour", category: "PPF", brand: "Full body PPF", name: "Colour film", label: "Full body colour PPF",
    size_prices: bySize(290000, 330000, 380000, 420000), warranty: "5 to 7 years", duration: null,
    panel_select: true, full_body: true, description: "A new colour, with the original paint safe underneath.",
    features: ["50+ colours", "Matte, gloss, satin or metallic", "Fully reversible"],
  },
  {
    id: "cer_gold", category: "Ceramic", brand: "GYEON ceramic", name: "Gold",
    size_prices: bySize(40000, 45000, 50000, 55000), warranty: "1 year", duration: "3 working days",
    description: "GYEON Can Coat EVO.", features: ["Full detailing included", "UV and chemical resistance"],
  },
  {
    id: "cer_platinum", category: "Ceramic", brand: "GYEON ceramic", name: "Platinum",
    size_prices: bySize(45000, 50000, 55000, 60000), warranty: "2 years", duration: "3 working days",
    description: "GYEON Q² One EVO.", features: ["Full detailing included", "Deep mirror gloss"],
  },
  {
    id: "cer_ultimate", category: "Ceramic", brand: "GYEON ceramic", name: "Ultimate",
    size_prices: bySize(60000, 65000, 70000, 75000), warranty: "2 years", duration: "3 working days",
    description: "GYEON Q² Pure, with 3 year durability.", features: ["Wheels and glass included", "Paint correction included"],
  },
  {
    id: "det_complete", category: "Detailing", name: "Complete detailing",
    size_prices: bySize(18000, 22000, 24000, 27000), duration: "2 to 3 working days",
    description: "Interior and exterior together.", features: ["Paint correction", "Engine bay cleaning"],
  },
  {
    id: "det_exterior", category: "Detailing", name: "Exterior detailing",
    size_prices: bySize(12000, 14000, 16000, 18000), duration: "2 to 3 working days",
    description: "Foam wash, compounding and scratch removal.", features: ["Protectant coating", "Rim and tyre dressing"],
  },
  {
    id: "det_interior", category: "Detailing", name: "Interior detailing",
    size_prices: bySize(10000, 12000, 14000, 16000), duration: "2 to 3 working days",
    description: "Seats, carpets, plastics and leather.", features: ["Seats deep cleaned", "De-odorised"],
  },
  {
    id: "tint_full", category: "Tint", brand: "NAR heat control tint", name: "Full car", label: "Full car NAR tint",
    size_prices: bySize(18500, 25000, 27000, 29500), duration: "1 day",
    description: "Up to 99% UV and 90% infrared rejection.", features: ["Four shades, light to super dark"],
  },
  {
    id: "tint_doors", category: "Tint", brand: "NAR heat control tint", name: "Front and back doors", label: "Door glass NAR tint",
    size_prices: bySize(9500, 11500, 13000, 14500), duration: "1 day",
  },
  {
    id: "tint_windscreen", category: "Tint", brand: "NAR heat control tint", name: "Windscreen", label: "Windscreen NAR tint",
    size_prices: bySize(7500, 8500, 10000, 12000), duration: "1 day",
  },
  {
    id: "antirust", category: "Anti-rust", name: "MIPA rubberised undercoating",
    size_prices: bySize(22000, 25000, 30000, 33000), duration: "4 to 6 hours",
    description: "Keeps moisture and salt off the underbody.", features: ["Less road noise"],
  },
  {
    id: "uv_inspection", category: "Inspection", name: "UV light paint inspection",
    size_prices: bySize(5500, 6500, 7500, 10000), duration: "30 minutes",
    description: "Shows repaint, filler and rust before you buy a used car.", features: ["Full panel report"],
  },
  {
    id: "denting", category: "Body work", name: "Denting and painting", price_on_request: true,
    description: "Dent removal and panel repaint, matched to your colour by computer.",
  },
].map(service);

const addons = [
  { id: "dent_repair", name: "Dent or scratch repair", price: 0 },
  { id: "tint_backscreen", name: "Back screen tint", price: 0 },
].map((a, i) => ({ ...a, sort_order: i + 1 }));

const vehicles = [
  ["Daihatsu", "Mira", "Hatchback", "hatchback"], ["Nissan", "Dayz", "Hatchback", "hatchback"], ["Suzuki", "Swift", "Hatchback", "hatchback"],
  ["Suzuki", "Cultus", "Hatchback", "hatchback"], ["Kia", "Picanto", "Hatchback", "hatchback"],
  ["Toyota", "Corolla", "Sedan", "sedan"], ["Toyota", "Yaris", "Sedan", "sedan"], ["Honda", "Civic", "Sedan", "sedan"],
  ["Honda", "City", "Sedan", "sedan"], ["Hyundai", "Sonata", "Sedan", "sedan"], ["BMW", "7 Series", "Sedan", "sedan"], ["Bentley", "Continental GT", "Sedan", "coupe"],
  ["Haval", "H6", "SUV", "suv"], ["Kia", "Sportage L", "SUV", "suv"], ["Jaecoo", "J7", "SUV", "suv"],
  ["GWM", "Tank 500", "XL SUV", "large_suv"], ["Toyota", "Land Cruiser", "XL SUV", "large_suv"], ["Lexus", "LX570", "XL SUV", "large_suv"],
].map(([make, model, size, body_type], i) => ({ id: i + 1, make, model, size, body_type, sort_order: i + 1 }));

const panels = [
  ["hood", "Bonnet", "Bonnet"], ["front_bumper", "Front bumper", "Front Bumper"], ["front_fenders", "Front fenders", "Front Fenders"],
  ["headlights", "Headlights", "Headlights"], ["side_mirrors", "Mirrors", "Side Mirrors"], ["a_pillars", "Pillars", "Pillar"],
  ["roof", "Roof", "Roof"], ["doors", "Doors", "All Doors"], ["rear_quarters", "Rear quarters", "Rear Fenders"],
  ["boot", "Boot", "Trunk"], ["rear_bumper", "Rear bumper", "Rear Bumper"], ["rocker_panels", "Side skirts", "Rocker Panels"],
].map(([id, label, mesh_id], i) => ({ id, label, mesh_id, svg_path: null, sort_order: i + 1 }));

const stages = [
  ["Booked", "Your slot is reserved. RAD confirms your drop-off time on WhatsApp."],
  ["Car received", "Your car is checked in at the studio on Shahrah-e-Qaideen."],
  ["UV paint inspection", "Every panel is checked under UV light, and existing marks are photographed."],
  ["Wash and decontamination", "Foam wash and clay, so film or coating bonds to clean paint."],
  ["Paint correction", "Machine polishing takes out swirls and light scratches."],
  ["Film or coating", "NAR film or GYEON coating goes on, panel by panel."],
  ["Final check", "One last look under the studio lights before handover."],
  ["Ready for collection", "Your car is ready. Come and see it.", true],
  ["Warranty issued", "Your warranty card, saved with your booking.", true],
].map(([name, description, is_final = false], i) => ({ id: i + 1, name, description, is_final, sort_order: i + 1 }));

const settings = {
  id: 1,
  shop_name: "Revive Auto Detailing",
  tagline: "PPF, ceramic coating, tint and detailing in Karachi.",
  city: "Karachi",
  address_label: "A-65, Main Shahrah-e-Qaideen, Khudadad Colony, Karachi",
  hours: "Monday to Saturday, 9 am to 7 pm",
  closed_days: [0],
  contact_phone: "+92 303 7231111",
  contact_email: "info@reviveautodetailing.pk",
  whatsapp: "+923037231111",
  currency: "PKR",
  locale: "en-PK",
  timezone: "Asia/Karachi",
  vat_rate: 0,
  bay_limit: 4,
  bays: 4,
  size_multipliers: bySize(1, 1, 1, 1),
  size_labels: SIZES,
  logo_url: photo("white_logo-02.png", 480),
  theme: {
    look: "stone", accent: "#2563eb", accent_strong: "#3b82f6", bg: "#000000", surface: "#0b0d12", price: "#ffffff",
    font: "Mona Sans", display_font: "Mona Sans",
  },
  social_links: ["https://www.instagram.com/reviveautodetailing.pk/", "https://www.facebook.com/reviveautodetailing.pk/"],
  promo: null,
  plate_example: "BXY 123",
  demo_notice: "Demo for RAD by SK Productions. Bookings here are not real.",
  home: {
    hero: photo(PHOTOS.studio, 1800),
    hero_small: photo(PHOTOS.studio, 1100),
    hero_alt: "Orange Bentley and grey BMW inside the RAD studio",
    lead: "See your price, book your day, then watch your car move through the studio on your phone.",
    trust: "Rated 4.9 on Google. NAR and GYEON certified.",
    prices: ["ppf_nar_classic", "ppf_colour", "cer_platinum", "det_complete", "tint_full", "antirust"],
    photos: [
      { src: photo(PHOTOS.film, 900), alt: "White Bentley in the RAD studio beside a roll of NAR Premium film", title: "NAR Premium film", text: "8.5 mil, self-healing, with a 7 year warranty.", service: "ppf_nar_premium" },
      { src: photo(PHOTOS.cabin, 1100), alt: "Cleaned cream leather cabin with a RAD floor mat", title: "Interior detailing", text: "Seats, carpets, plastics and leather, cleaned and dressed.", service: "det_interior" },
    ],
    sample: { plate: "DEMO 2", last4: "0002" },
    credit: { name: "SK Productions", logo: "/studio/sk.svg", href: "https://gotlosthdi.github.io/sk-productions/" },
  },
};

export const config = { packages, addons, vehicles, panels, stages, shop_settings: [settings] };

// RAD is closed on Sundays, so no sample job starts on one.
const openDay = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.getDay() === 0 ? offset + (offset > 0 ? 1 : -1) : offset;
};

export function sampleData({ day: dayAt, at: timeAt }) {
  const day = (n) => dayAt(openDay(n));
  const at = (n, ...time) => timeAt(openDay(n), ...time);
  const all = panels.map((p) => p.id);
  const bookings = [
    {
      id: 1041, created_at: at(-4), customer_name: "Ahmed Raza", customer_phone: "+92 000 0000001",
      vehicle_make: "Toyota", vehicle_model: "Land Cruiser", vehicle_year: "2025", vehicle_reg: "DEMO 1", vehicle_size: "XL SUV",
      package_id: "ppf_nar_classic", panels: all, addons: [], booking_date: day(-1), status: "Paint correction", total_price: 370000, bay: 1,
      check_in: { at: at(-1), fuel: "Half", damage: ["front_bumper"], odometer: 18420, damage_note: "Stone chips on the front bumper." },
    },
    {
      id: 1042, created_at: at(-3), customer_name: "Bilal Khan", customer_phone: "+92 000 0000002",
      vehicle_make: "Bentley", vehicle_model: "Continental GT", vehicle_year: "2022", vehicle_reg: "DEMO 2", vehicle_size: "Sedan",
      package_id: "ppf_nar_premium", extra_packages: ["tint_full"], panels: all, addons: [], booking_date: day(-2), status: "Film or coating", total_price: 355000, bay: 2,
      check_in: { at: at(-2), fuel: "Three quarters", damage: [], odometer: 9230 },
    },
    {
      id: 1043, created_at: at(-1), customer_name: "Sara Malik", customer_phone: "+92 000 0000003",
      vehicle_make: "Honda", vehicle_model: "Civic", vehicle_year: "2024", vehicle_reg: "DEMO 3", vehicle_size: "Sedan",
      package_id: "cer_platinum", extra_packages: ["tint_full"], panels: [], addons: [], booking_date: day(0), status: "Car received", total_price: 75000, bay: null, check_in: null,
    },
    {
      id: 1044, created_at: at(-7), customer_name: "Usman Tariq", customer_phone: "+92 000 0000004",
      vehicle_make: "Jaecoo", vehicle_model: "J7", vehicle_year: "2026", vehicle_reg: "DEMO 4", vehicle_size: "SUV",
      package_id: "ppf_nar_classic", panels: all, addons: [], booking_date: day(-5), status: "Ready for collection", total_price: 330000, bay: null, completed_at: at(-1, 17, 40),
      check_in: { at: at(-5), fuel: "Quarter", damage: ["hood"], odometer: 1210, damage_note: "Light swirls on the bonnet." },
    },
    {
      id: 1045, created_at: at(-2), customer_name: "Hira Siddiqui", customer_phone: "+92 000 0000005",
      vehicle_make: "Toyota", vehicle_model: "Corolla", vehicle_year: "2023", vehicle_reg: "DEMO 5", vehicle_size: "Sedan",
      package_id: "det_complete", extra_packages: ["antirust"], panels: [], addons: [], booking_date: day(3), status: "Booked", total_price: 47000, bay: null, check_in: null,
    },
  ];
  const payments = [
    { id: 1, booking_id: 1041, amount: 150000, kind: "deposit", method: "transfer", paid_at: at(-3, 11, 20) },
    { id: 2, booking_id: 1042, amount: 200000, kind: "deposit", method: "transfer", paid_at: at(-3, 13, 0) },
    { id: 3, booking_id: 1044, amount: 100000, kind: "deposit", method: "cash", paid_at: at(-7, 10, 30) },
    { id: 4, booking_id: 1044, amount: 230000, kind: "payment", method: "transfer", paid_at: at(0, 12, 0) },
  ];
  const booking_photos = [
    { id: 1, booking_id: 1042, stage: "Car received", url: photo(PHOTOS.film, 900), caption: "In the bay", created_at: at(-2, 9, 30) },
  ];
  return { bookings, payments, booking_photos };
}
