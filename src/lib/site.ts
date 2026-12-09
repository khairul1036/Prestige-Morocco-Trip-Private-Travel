import type { Copy } from "./i18n/messages";

// Business facts and original copy from prestigemoroccotrip.com. Single source for every page.
export const SITE = {
  name: "Prestige Morocco Trip",
  url: "https://prestigemoroccotrip.com",
  phoneDisplay: "+212 666-395574",
  phoneHref: "tel:+212666395574",
  phone2Display: "+212 (0) 600-368458",
  phone2Href: "tel:+212600368458",
  email: "prestigemoroccotrips@gmail.com",
  emailDisplay: "Prestigemoroccotrips@gmail.com",
  hours: "24h - 7/7days",
  address: "7-23 Rue de la Kasbah, 40000 Marrakech, Morocco",
  whatsappNumber: "212666395574",
  facebook: "https://www.facebook.com/said.achbani.14?mibextid=ZbWKwL",
  instagram: "https://www.instagram.com/prestige_morocco_trip/profilecard/?igsh=NjdwazB6dXhxZHR0",
  description:
    "offers exceptional travel experiences in Morocco. We specialize in personalized tours that highlight the country’s rich culture and stunning landscapes. Our expert guides ensure authentic adventures tailored to your preferences, prioritizing luxury service while remaining budget-friendly for an unforgettable journey!",
} as const;

export function whatsappLink(subject?: string, copy?: Copy): string {
  const specific = "Hello Prestige Morocco Trip, I would like more information about: {{subject}}";
  const general = "Hello Prestige Morocco Trip, I would like more information about your services.";
  const text = subject
    ? copy?.(specific, { subject }) ?? specific.replace("{{subject}}", () => subject)
    : copy?.(general) ?? general;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const HERO = {
  title: "Discover the Enchanting Morocco: Book Your Journey Now!",
  cta: "Book Now",
};

export const EXCELLENCE = {
  title: "Discover Travel Excellence",
  text: "Creating experiences that fulfill your desires, combining luxury, heritage, and excitement.",
  items: [
    {
      title: "Tell Us Your Travel Goals",
      text: "Personalize your trip to fit your unique wishes and interests.",
    },
    {
      title: "Send Us Your Destinations",
      text: "Enjoy the best prices, guaranteed to match any better offer found.",
    },
    {
      title: "Share Your Travel Style",
      text: "Let us know your preferences for customized suggestions.",
    },
    {
      title: "Trusted and Reliable Agency",
      text: "Book safely with a well-reviewed and reputable tour partner.",
    },
  ],
};

export const WHO_WE_ARE = {
  title: "Who we are",
  text: "Embark on an extraordinary exploration of Morocco with our unparalleled tourist transport, professional transportation, and curated touring and trips services. Experience seamless journeys, knowledgeable guides, and unforgettable adventures that will immerse you in the wonders of Morocco’s top destinations. Your discovery begins with Prestige Morocco Trip, your trusted partner for memorable and luxurious travel experiences.",
};

export type Service = {
  id: string;
  title: string;
  text: string;
  image: string;
  cta: string;
  to: "/airport-transfers" | "/services" | "/tours-and-trips" | "/contact-us";
  group: "transport" | "travel";
};

export const SERVICES: Service[] = [
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    text: "Pick-up and drop-off services between airports (such as Casablanca Mohammed V International Airport or Marrakech Menara Airport) and hotels or other designated locations.",
    image: "svc-airport",
    cta: "Explore Airport Transfer",
    to: "/airport-transfers",
    group: "transport",
  },
  {
    id: "city-transfers",
    title: "City Transfers",
    text: "Prestige Morocco Trip provides premium transportation within cities such as Marrakech, Casablanca, Fes, and Tangier, offering seamless transfers between hotels, attractions, and major landmarks.",
    image: "svc-city",
    cta: "View City Transfer",
    to: "/services",
    group: "transport",
  },
  {
    id: "private-transfers",
    title: "Private Transfers",
    text: "Experience personalized transportation with Prestige Morocco Trip's private transfers. Our private vehicles with drivers empower tourists to customize their itineraries and visit specific destinations according to their preferences. Enjoy the flexibility of tailored travel with our dedicated private transfer services.",
    image: "svc-private",
    cta: "Explore Private Transfer",
    to: "/services",
    group: "transport",
  },
  {
    id: "luxury-transfers",
    title: "Luxury Transfers",
    text: "Indulge in opulence and sophistication with Prestige Morocco Trip's luxury transfers. Redefine upscale travel as you experience unparalleled comfort and style in our luxurious sedan deluxe or 4x4 vehicles. Elevate your journey with our premier transport services for a truly luxurious exploration of Morocco's enchanting destinations.",
    image: "svc-luxury",
    cta: "Explore Luxury Transfer",
    to: "/services",
    group: "transport",
  },
  {
    id: "professional-transportation",
    title: "Professional Transportation",
    text: "Experience seamless event transportation with Prestige Morocco Trip. Whether you're hosting conferences, special occasions, or corporate events, we specialize in managing transportation logistics. Our dedicated team ensures smooth and efficient transportation for all attendees. Contact us today to elevate your event with our expert services.",
    image: "svc-professional",
    cta: "See Transportation",
    to: "/services",
    group: "transport",
  },
  {
    id: "hire-car-with-driver",
    title: "Hire Car with Driver",
    text: "Enjoy effortless travel with Prestige Morocco Trip’s hire-car-with-driver service. Our professional chauffeurs ensure a smooth, comfortable, and reliable journey—whether you're exploring the city, attending meetings, or heading to special events. Relax and travel in style with our premium vehicles and dedicated service.",
    image: "svc-hire",
    cta: "Hire a Driver",
    to: "/contact-us",
    group: "transport",
  },
  {
    id: "sightseeing-tours",
    title: "Sightseeing Tours",
    text: "Guided tours to explore popular tourist destinations such as the medinas (old towns), historic sites, architectural landmarks (like Hassan II Mosque in Casablanca or Koutoubia Mosque in Marrakech), or natural attractions like the Sahara Desert or the Atlas Mountains.",
    image: "svc-sightseeing",
    cta: "Explore Sightseeing",
    to: "/services",
    group: "travel",
  },
  {
    id: "touring",
    title: "Touring",
    text: "Embark on a captivating exploration with Prestige Morocco Trip's exclusive touring experiences. Immerse yourself in vibrant cities, breathtaking landscapes, and cultural treasures. Our expert guides and seamless logistics ensure a transformative adventure, leaving you longing for more. Unveil Morocco's enchantment today.",
    image: "svc-touring",
    cta: "Explore Touring",
    to: "/tours-and-trips",
    group: "travel",
  },
  {
    id: "day-trips-and-excursions",
    title: "Day Trips and Excursions",
    text: "Immerse yourself in Morocco's captivating essence with our expertly curated day trips and excursions. Spanning iconic cities, mesmerizing landscapes, and cultural treasures, discover the wonders of this enchanting country. Our seamless logistics, knowledgeable guides, and unforgettable experiences ensure a journey beyond the ordinary.",
    image: "svc-daytrips",
    cta: "Explore Day Trips",
    to: "/tours-and-trips",
    group: "travel",
  },
];

export type Audience = {
  slug: "for-tourists" | "for-professionals" | "for-family-events";
  title: string;
  text: string;
  image: string;
};

export const AUDIENCES: Audience[] = [
  {
    slug: "for-tourists",
    title: "For Tourists",
    text: "At Prestige Morocco Trip, we go beyond trip planning – we craft enduring memories. Our dedicated team meticulously designs unforgettable adventures, paying close attention to every detail. From seamless airport transfers to exhilarating tours and immersive experiences, we bring your unique vision to life. We believe that travel is about personal transformation, not just reaching a destination. Explore our personalized journeys, meticulously designed to create memories that last a lifetime.",
    image: "aud-tourists",
  },
  {
    slug: "for-professionals",
    title: "For Professionals",
    text: "In the fast-paced world of modern professionals, we understand the need for efficiency and sophistication. That's why we extend our services to offer private transfers and transportation solutions for a wide range of events, conferences, and meetings. Our offerings are meticulously designed to meet your business requirements, ensuring punctuality, reliability, and a touch of sophistication for your corporate gatherings.",
    image: "svc-hire",
  },
  {
    slug: "for-family-events",
    title: "For Family Events",
    text: "Prestige Morocco Trip is your trusted partner, catering to tourists professionals, and individuals looking to elevate their special occasions. Whether you're organizing a dream wedding, celebrating a significant anniversary, or planning any memorable event, we're here to add sophistication and punctuality to your moments. Our private transfers and event transportation services are designed to make your personal milestones truly unforgettable. Trust us to enhance your special day, creating memories that will last a lifetime.",
    image: "aud-family",
  },
];

export const SERVICES_INTRO = {
  title: "Our services",
  subtitle: "Prestige Morocco Trip: Elevating Travel and Business Experiences",
  text: "At Prestige Morocco Trip, we are your gateway to unparalleled travel experiences. With an unwavering passion for exploration, we are dedicated to transforming your wanderlust into extraordinary journeys. Whether you’re a leisure traveler in pursuit of unforgettable vacations or a seasoned professional requiring seamless transportation solutions, we stand as your trusted partner, offering a comprehensive array of services designed to elevate your travel adventure.",
};

export const WHY_CHOOSE = {
  title: "Why Choose Prestige Morocco Trip?",
  items: [
    {
      title: "Tailored Trips with Heart",
      text: "Each journey is crafted to reflect your unique travel vision and style.",
    },
    {
      title: "Reliable, Classy Transfers",
      text: "Professional service for smooth airport rides and event transportation.",
    },
    {
      title: "Fun for the Whole Family",
      text: "Exciting, safe, and enriching tours designed for all age groups to enjoy.",
    },
    {
      title: "Experts You Can Trust",
      text: "Our local team ensures authentic, seamless, and worry-free experiences.",
    },
  ],
};

export const TESTIMONIALS = [
  {
    name: "More Avitan",
    text: "Prestige Morocco Trip took our corporate event to the next level with their outstanding private transfer services. Their punctuality and sophistication added a touch of professionalism to our conference. The seamless logistics and attention to detail positively impacted our brand. Trustworthy, reliable, and efficient – just what we needed for a successful business event. Hats off to the Prestige Morocco Trip team!",
  },
  {
    name: "Namae Bnhamo",
    text: "Making our family reunion in Morocco a reality was such a breeze with Prestige Morocco Trip. Their personalized private transfer service made sure everyone got there comfortably and on time. From the fun family-friendly tours to planning our schedule just the way we wanted, every moment was full of joy. The guides added a cultural twist, making our reunion truly memorable. Thanks, Prestige Morocco Trip, for turning our family's dream into a heartwarming reality!",
  },
  {
    name: "Nili Vaknin",
    text: "Embarking on a journey with Prestige Morocco Trip was an absolute delight! The seamless airport transfers and captivating day trips added a touch of magic to my Moroccan adventure. The knowledgeable guides made every historical site come to life. An experience filled with enchantment and discovery, leaving me with memories I'll cherish forever. Thank you, Prestige Morocco Trip, for turning my wanderlust into reality!",
  },
];

export const FLEET_INTRO =
  "At Prestige Morocco Trip, our fleet is exclusively composed of top-of-the-line vehicles, featuring the Mercedes Vito and Toyota Prado TX. These premium options represent the pinnacle of comfort, style, and reliability. Immerse yourself in the sophistication of the Mercedes Vito or indulge in the rugged elegance of the Toyota Prado TX. With our carefully curated fleet, we prioritize your safety and ensure that every journey is a seamless blend of luxury and performance. Choose Prestige Morocco Trip for a travel experience that transcends the ordinary, where our select fleet becomes the perfect complement to your extraordinary adventure.";

export const VEHICLES = [
  {
    id: "mercedes-benz-vito",
    name: "Mercedes - Benz Vito",
    text: "Experience unmatched comfort and safety with the Mercedes Vito at Prestige Morocco Trip. Our fleet combines elegance with practicality, ideal for tourists, professionals, and families. Enjoy a spacious interior, advanced safety features, and meticulous cleanliness. Whether it’s city transfers, sightseeing tours, or private events, trust in the epitome of travel luxury with our Mercedes Vito fleet.",
    specs: [
      ["Model", "Mercedes Benz Vito"],
      ["Seating Capacity", "Up to 7 passengers"],
      [
        "Features",
        "Air Conditioning, Comfortable Seating, Sliding Doors for Easy Access, Spacious Interior, Bluetooth Connectivity, Safety Airbags, ABS Brakes",
      ],
      [
        "Usage",
        "Versatile for city transfers, sightseeing tours, and private events. Offers a blend of comfort and sophistication for tourists, professionals, and families.",
      ],
    ],
    images: ["fleet-mercedes-vans", "fleet-van-interior", "fleet-van-airport", "vito-3", "vito-5"],
  },
  {
    id: "toyota-prado-tx",
    name: "Toyota Prado TX",
    text: "Explore Morocco’s beauty with Prestige Morocco Trip’s Toyota Prado TX. Tailored for safety and luxury, this vehicle ensures a secure and spacious journey for tourists, professionals, and families. With advanced features and meticulous cleanliness, your adventure with us promises unparalleled comfort. Choose Prestige Morocco Trip for an extraordinary travel experience in the Toyota Prado TX.",
    specs: [
      ["Model", "Toyota Land Cruiser Prado TX"],
      ["Seating Capacity", "7 passengers"],
      [
        "Features",
        "4WD, Air Conditioning, Leather Seats, Navigation System, Bluetooth Connectivity, Safety Airbags, ABS Brakes",
      ],
      [
        "Usage",
        "Ideal for desert and off-road environments, perfect for adventurous tours and exploring rugged terrains.",
      ],
    ],
    images: ["prado-1", "prado-2"],
  },
] as const;

export const TRANSFERS = [
  {
    id: "casablanca-airport-transfer",
    title: "Casablanca Airport Transfer",
    text: "Stress-free transport from Casablanca Airport to your destination. Professional driver, luggage assistance, and on-time pickup.",
    image: "transfer-casablanca",
    airport: "Casablanca Mohammed V International Airport",
  },
  {
    id: "marrakech-airport-transfer",
    title: "Marrakech Airport Transfer",
    text: "Private, comfortable transfer from Marrakech Menara Airport to your hotel. Meet & greet, air-conditioned vehicle, and reliable service.",
    image: "transfer-marrakech",
    airport: "Marrakech Menara Airport",
  },
] as const;

export const TRANSFER_PRICE = "From 15 EUR";

export const TARGET_SERVICES = [
  {
    id: "marrakech-airport-transfers",
    badge: "Airport Pickup",
    title: "Marrakech Airport Transfers",
    text: "Private, punctual transfers between Marrakech Menara Airport (RAK) and your hotel or riad with meet & greet, luggage help, and A/C vehicles.",
    image: "transfer-marrakech",
    cta: "Book Airport Transfer",
    to: "/airport-transfers" as const,
  },
  {
    id: "day-trips-from-marrakech",
    badge: "1-Day Excursions",
    title: "Day Trips from Marrakech",
    text: "Guided full-day escapes from Marrakech to the Atlas Mountains, Ourika Valley, Ouzoud Waterfalls, Aït Ben Haddou, and Essaouira.",
    image: "svc-daytrips",
    cta: "Explore Day Trips",
    to: "/tours-programs-day-trips-from-marrakech" as const,
  },
  {
    id: "morocco-tours",
    badge: "Multi-Day Programs",
    title: "Morocco Tours",
    text: "Custom private multi-day tours across Morocco's imperial cities, Sahara Desert dunes, Kasbahs, and coastal highlights with local drivers.",
    image: "svc-touring",
    cta: "Browse Morocco Tours",
    to: "/tours-and-trips" as const,
  },
] as const;

// Listed on the original "Book online" page.
export const ONLINE_SERVICES = [
  {
    id: "ourika-atlas-mountains-and-3-valley",
    title: "Ourika atlas mountains and 3 valley",
    displayTitle: "Ourika, the Atlas Mountains and Three Valleys",
    duration: "9 hr",
    price: "MAD 200",
    image: "about-5",
  },
  {
    id: "marrakech-transfer",
    title: "Marrakech transfer",
    displayTitle: "Marrakech Transfer",
    duration: "30 min",
    price: "MAD 200",
    image: "transfer-book",
  },
] as const;

export const ABOUT = {
  welcomeTitle: "Welcome to Prestige Morocco Trip",
  welcome:
    "Ready to turn wanderlust into reality? At Prestige Morocco Trip, we specialize in crafting extraordinary travel experiences. Beyond planning trips, we curate unforgettable adventures, from airport and city transfers to sightseeing tours, day trips, and private excursions. Our meticulous attention to detail and passion for exploration make us your trusted partner in transforming travel dreams into remarkable journeys. Ready to embark on a voyage of a lifetime? Join Prestige Morocco Trip for unparalleled travel experiences.",
  title: "About us",
  before: [
    "At Prestige Morocco Trip, let the allure of our passion-infused journey transport you to a world where every travel desire finds its match. Whether you’re a leisure aficionado yearning for unforgettable vacations, a discerning professional in search of reliable transportation solutions, or a family eager for enriching experiences, we stand as your unwavering ally.",
    "For Tourists: Our dedicated team, composed of seasoned travelers, transcends the ordinary by crafting bespoke experiences. We meticulously curate extraordinary memories, ensuring each journey unfolds as a cherished tapestry of adventures. From seamless airport transfers to enchanting sightseeing tours, immersive touring experiences, exhilarating day trips, and culturally rich excursions, we possess the resources to bring your unique vision to life. We understand that travel is more than reaching a destination; it’s the transformative journey along the way.",
    "For Professionals: Acknowledging the demands of the modern professional world, we specialize in providing elite private transfers and tailored transportation solutions for various events. Our services are meticulously designed to meet your business needs, promising punctuality, reliability, and a touch of sophistication for corporate events, conferences, and meetings.",
  ],
  gallery: [
    { name: "about-1", alt: "Ouzoud waterfalls guided hike and boat trip" },
    { name: "about-2", alt: "Hot air balloons over Marrakech" },
    { name: "about-3", alt: "Merzouga desert camp" },
    { name: "about-4", alt: "Mediterranean coast of Morocco" },
    { name: "about-5", alt: "Ourika Valley in the Atlas Mountains" },
    { name: "about-6", alt: "Agafay desert dinner show" },
  ],
  after: [
    "For Families: Recognizing the desire for enriching family experiences, we excel in crafting journeys that cater to all ages. From thoughtfully planned itineraries to family-friendly tours and excursions, we ensure your travel experience is seamless, filled with shared moments and joyous memories.",
    "So, when you’re poised to transform your travel dreams into reality, seeking a journey that transcends the ordinary, Prestige Morocco Trip is your gateway to opulent adventure. Your extraordinary sojourn commences with us. Let’s traverse the world together, unlocking one unforgettable destination at a time.",
    "Contact us today to commence your unparalleled journey, where every detail is artfully curated to ensure a travel experience that surpasses expectations. Trust us with your dreams, and let Prestige Morocco Trip be the catalyst for your unforgettable adventure.",
  ],
};

export const CONTACT_INTRO =
  "Embark on a journey of enchantment with Prestige Morocco Trip. Whether you’re fueled by wanderlust, organizing a professional event, or planning a cherished family celebration, we’re here to turn your dreams into reality. Contact us today to unlock extraordinary experiences. Our dedicated team is ready to guide you through our tailored services. Mention your desired service and passenger count for personalized assistance. Every step of your journey or special occasion is infused with seamless perfection and unforgettable memories. Your adventure awaits – reach out now, and let’s create the enchanting experience you’ve been dreaming of.";

export const TOURS_INTRO = "Find suggested tour programs and day trips";
