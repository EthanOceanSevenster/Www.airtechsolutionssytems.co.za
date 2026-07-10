// Shared site content for AirTech Solution Systems.

export const PHONE = "075 015 4149";
export const PHONE_TEL = "+27750154149";
export const EMAIL = "Airtechsolutionssystem@gmail.com";
export const WHATSAPP =
  "https://wa.me/27750154149?text=Hi%20AirTech%2C%20I%27d%20like%20a%20quote";

export interface IconItem {
  title: string;
  desc: string;
  icon: string;
}

export const ADVANTAGES: IconItem[] = [
  { title: "Strong Cooling", desc: "Powerful, even cooling you feel from minute one.", icon: "M12 2v20M2 12h20M4.5 4.5l15 15M19.5 4.5l-15 15" },
  { title: "Energy Efficient", desc: "Modern systems that lower your bills.", icon: "M13 2L4 14h6l-1 8 9-12h-6z" },
  { title: "Low Noise", desc: "Quiet, comfortable operation day and night.", icon: "M11 5L6 9H2v6h4l5 4zM16 9a4 4 0 0 1 0 6" },
  { title: "Affordable Prices", desc: "Honest, upfront pricing with no surprises.", icon: "M3 11l8-8 9 9-8 8zM7.5 7.5h.01" },
];

export interface Solution {
  title: string;
  desc: string;
  img: string;
  points: string[];
}

export const SOLUTIONS: Solution[] = [
  {
    title: "Residential Aircon",
    desc: "Keep your home cool, quiet and comfortable all year with a professionally installed wall-split system.",
    img: "/work/living-room.jpeg",
    points: [
      "Wall-mounted split systems",
      "Supply of all major brands",
      "Installation & relocation",
      "Regas, service & repair",
    ],
  },
  {
    title: "Commercial & Offices",
    desc: "Reliable climate control for offices, shops, industrial sites and server rooms — sized and installed for the space.",
    img: "/work/cassette-office.jpeg",
    points: [
      "Ceiling cassette & ducted systems",
      "Offices, shops & industrial sites",
      "Server room & UPS cooling",
      "Maintenance plans available",
    ],
  },
  {
    title: "Cold Rooms & Refrigeration",
    desc: "Refrigeration and ventilation solutions that keep stock cold and kitchens safe — supplied, installed and repaired.",
    img: "/work/outdoor-row.jpeg",
    points: [
      "Cold room supply & installation",
      "Condenser & evaporator repairs",
      "Restaurant extraction & ventilation",
      "Breakdown call-outs",
    ],
  },
];

export const BRANDS = ["Midea", "Samsung", "LG", "Daikin", "Gree", "Hisense", "Comfee"];

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export const PROCESS: ProcessStep[] = [
  { step: "01", title: "Get in touch", desc: "Call, WhatsApp or send the form — tell us what you need." },
  { step: "02", title: "Free quote", desc: "We assess the job and give you a clear, no-obligation price." },
  { step: "03", title: "Expert install", desc: "Clean, professional installation or repair, done right." },
  { step: "04", title: "Aftercare", desc: "Ongoing service and support to keep you cool all year." },
];

// Note: confirm/adjust these with the business owner.
export const HOURS = [
  { day: "Monday – Friday", time: "8:00 – 17:00" },
  { day: "Saturday", time: "8:00 – 13:00" },
  { day: "Sunday & public holidays", time: "Closed" },
];

export interface Service {
  title: string;
  desc: string;
  icon: string;
}

export const SERVICES: Service[] = [
  { title: "Aircon Installation", desc: "Professional installation done right the first time, for any make or model.", icon: "M12 3v18M5 8l7-5 7 5M5 8v8l7 5 7-5V8" },
  { title: "Service & Maintenance", desc: "Keep your system running at peak performance and extend its lifespan.", icon: "M10.3 3.6a2 2 0 0 1 3.4 0l.6 1a2 2 0 0 0 2.3 1l1.1-.3a2 2 0 0 1 2.4 2.4l-.3 1.1a2 2 0 0 0 1 2.3l1 .6a2 2 0 0 1 0 3.4l-1 .6a2 2 0 0 0-1 2.3l.3 1.1a2 2 0 0 1-2.4 2.4l-1.1-.3a2 2 0 0 0-2.3 1l-.6 1a2 2 0 0 1-3.4 0l-.6-1a2 2 0 0 0-2.3-1l-1.1.3a2 2 0 0 1-2.4-2.4l.3-1.1a2 2 0 0 0-1-2.3l-1-.6a2 2 0 0 1 0-3.4l1-.6a2 2 0 0 0 1-2.3l-.3-1.1A2 2 0 0 1 5.6 5.3l1.1.3a2 2 0 0 0 2.3-1z" },
  { title: "Repairs", desc: "Fast, reliable repairs for all makes and models — diagnosed and fixed.", icon: "M14.7 6.3a4 4 0 0 1-5.2 5.2L4 17v3h3l5.5-5.5a4 4 0 0 0 5.2-5.2l-2.1 2.1-2-.4-.4-2z" },
  { title: "Regas", desc: "Get your AC cooling like new again with an expert refrigerant regas.", icon: "M9 2h6v3H9zM10 5h4v3a4 4 0 0 1 3 3.9V20a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8.1A4 4 0 0 1 10 8z" },
  { title: "Cold Rooms", desc: "Supply, install and repair of cold rooms for shops, kitchens and storage.", icon: "M12 2v20M2 12h20M4.5 4.5l15 15M19.5 4.5l-15 15" },
  { title: "Server Room & UPS Cooling", desc: "Precision cooling that keeps server rooms and UPS systems safe and stable.", icon: "M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01" },
  { title: "Restaurant Ventilation", desc: "Supply and repair of extraction and ventilation systems for kitchens.", icon: "M3 12h18M6 8c0-2 2-3 3-2s3 2 3 0M9 16c0 2 2 3 3 2s3-2 3 0M15 8c0-2 2-3 3-2" },
  { title: "Minor & Major Services", desc: "From basic maintenance to complete system overhauls — full system care.", icon: "M9 11l3 3L22 4M21 12a9 9 0 1 1-6.2-8.6" },
];

export const WHY: IconItem[] = [
  { title: "Experienced technicians", desc: "Skilled, professional workmanship on every job.", icon: "M9 11l3 3L22 4M21 12a9 9 0 1 1-6.2-8.6" },
  { title: "All major brands", desc: "Midea, Samsung, LG, Daikin, Gree, Hisense & more.", icon: "M20 7L9 18l-5-5" },
  { title: "Free, honest quotes", desc: "Upfront pricing with no hidden surprises.", icon: "M3 11l8-8 9 9-8 8zM7.5 7.5h.01" },
  { title: "Fast response", desc: "Quick, reliable repairs when you need them most.", icon: "M13 2L4 14h6l-1 8 9-12h-6z" },
  { title: "Residential & commercial", desc: "Homes, offices, industrial sites and cold rooms.", icon: "M3 21V8l9-5 9 5v13M9 21v-6h6v6" },
  { title: "100% satisfaction", desc: "Comfort solutions built and serviced to last.", icon: "M12 2l2.4 7.4H22l-6 4.4 2.3 7.2L12 16.8 5.7 21l2.3-7.2-6-4.4h7.6z" },
];

export interface GalleryImage {
  src: string;
  caption: string;
  category: string;
}

export const GALLERY: GalleryImage[] = [
  { src: "/work/install-wall.jpeg", caption: "Residential wall-split installation", category: "Residential" },
  { src: "/work/residential-split.jpeg", caption: "Clean home aircon install", category: "Residential" },
  { src: "/work/industrial-hall.jpeg", caption: "Industrial hall climate control", category: "Commercial" },
  { src: "/work/cassette-midea.jpeg", caption: "Commercial ceiling cassette", category: "Commercial" },
  { src: "/work/service-cassette.jpeg", caption: "Servicing a ceiling unit", category: "Service & Repair" },
  { src: "/work/repair-internals.jpeg", caption: "On-site repairs", category: "Service & Repair" },
  { src: "/work/install-outdoor.jpeg", caption: "Outdoor condenser unit fitted", category: "Outdoor" },
  { src: "/work/office-split.jpeg", caption: "Office climate control", category: "Commercial" },
  { src: "/work/outdoor-row.jpeg", caption: "Multi-unit commercial install", category: "Outdoor" },
  { src: "/work/samsung-split-closeup.jpeg", caption: "New Samsung inverter unit installed", category: "Residential" },
  { src: "/work/samsung-bedroom-split.jpeg", caption: "Samsung wall-split in a main bedroom", category: "Residential" },
  { src: "/work/bedroom-split-coastal.jpeg", caption: "Bedroom comfort cooling", category: "Residential" },
  { src: "/work/main-bedroom-split.jpeg", caption: "Neat bedroom wall-split install", category: "Residential" },
  { src: "/work/guest-bedroom-split.jpeg", caption: "Guest bedroom aircon install", category: "Residential" },
  { src: "/work/poolside-bedroom-split.jpeg", caption: "Poolside bedroom wall-split", category: "Residential" },
  { src: "/work/lounge-split.jpeg", caption: "Lounge climate control", category: "Residential" },
  { src: "/work/modern-lounge-split.jpeg", caption: "Clean install in a modern lounge", category: "Residential" },
  { src: "/work/family-room-split.jpeg", caption: "Family room wall-split", category: "Residential" },
  { src: "/work/tv-room-split.jpeg", caption: "TV room cooling install", category: "Residential" },
  { src: "/work/midea-wall-split.jpeg", caption: "Midea wall-split mounted and running", category: "Residential" },
  { src: "/work/install-in-progress.jpeg", caption: "Wall-split installation in progress", category: "Residential" },
  { src: "/work/condenser-patio.jpeg", caption: "Midea outdoor unit at a patio", category: "Outdoor" },
  { src: "/work/courtyard-condenser.jpeg", caption: "Courtyard condenser with neat trunking", category: "Outdoor" },
  { src: "/work/garden-condenser.jpeg", caption: "Outdoor unit fitted in a garden corner", category: "Outdoor" },
];

export const SECTORS = [
  "Offices",
  "Industrial Areas",
  "Cold Rooms",
  "Server Rooms (UPS)",
  "Residential Spaces",
  "Restaurant Ventilation",
];
