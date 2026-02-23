import {
    Shield,
    Star,
    Users,
    Building2,
    Sparkles,
    UserCheck,
    Briefcase,
    Calendar,
    HeartPulse,
    type LucideIcon,
} from "lucide-react";

// ── Company Info ──────────────────────────────────────────────
export const COMPANY = {
    name: "Nayana Tours and Travels",
    shortName: "Nayana Tours",
    tagline: "Your Journey, Our Passion",
    phone: "+91 9742965513",
    email: "nayanatoursandtravelsbanglore@gmail.com.com",
    address: "Gruhalakshmi Housing Colony, Nagasandra, Bengaluru, Karnataka 560073",
    experience: "15+",
    foundedYear: 2010,
    whatsapp: "+91 9742965513",
};

// ── Navigation ────────────────────────────────────────────────
export const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Fleet", href: "/fleet" },
    { label: "Routes", href: "/routes" },
    { label: "Corporate", href: "/corporate" },
    { label: "Contact", href: "/contact" },
];

// ── Trust Stats ───────────────────────────────────────────────
export interface TrustStat {
    icon: LucideIcon;
    value: string;
    label: string;
    suffix?: string;
}

export const TRUST_STATS: TrustStat[] = [
    { icon: Shield, value: "15", suffix: "+", label: "Years Experience" },
    { icon: Star, value: "5.0", label: "Customer Rating" },
    { icon: Users, value: "3500", suffix: "+", label: "Happy Customers" },
    { icon: Building2, value: "10", suffix: "+", label: "Corporate Clients" },
];

// ── Services ──────────────────────────────────────────────────
export interface Service {
    icon: LucideIcon;
    title: string;
    description: string;
}

export const SERVICES: Service[] = [
    {
        icon: Sparkles,
        title: "Premium Hygiene",
        description:
            "Every vehicle is sanitized and deep-cleaned before each trip. We maintain the highest standards of cleanliness for your safety and comfort.",
    },
    {
        icon: UserCheck,
        title: "Verified Drivers",
        description:
            "All our drivers are professionally trained, background-verified, and experienced with 5+ years of safe driving records.",
    },
    {
        icon: Briefcase,
        title: "Corporate Services",
        description:
            "Tailored travel solutions for businesses — employee transport, client pickups, conference logistics, and monthly packages.",
    },
    {
        icon: Calendar,
        title: "Event Management",
        description:
            "Seamless transportation for weddings, corporate events, and large group outings with dedicated fleet coordination.",
    },
    {
        icon: HeartPulse,
        title: "Travel Care",
        description:
            "24/7 roadside assistance, real-time trip tracking, and dedicated support for a worry-free travel experience.",
    },
];

// ── Fleet ─────────────────────────────────────────────────────
export interface Vehicle {
    id: string;
    name: string;
    category: "standard" | "luxury";
    image: string;
    images: string[];
    seats: number;
    luggage: number;
    ac: boolean;
    localPrice: number;
    outstationPrice: number;
    description: string;
    features: string[];
}

export const VEHICLES: Vehicle[] = [
    {
        id: "swift-dzire",
        name: "Swift Dzire",
        category: "standard",
        image: "/images/vehicles/swift-dzire.jpg",
        images: [
            "/images/vehicles/swift-dzire.jpg",
            "/images/vehicles/swift-dzire.jpg",
            "/images/vehicles/swift-dzire.jpg",
        ],
        seats: 4,
        luggage: 2,
        ac: true,
        localPrice: 2500,
        outstationPrice: 12,
        description:
            "Compact and comfortable sedan, perfect for city rides and short outstation trips. Known for its fuel efficiency and smooth ride.",
        features: ["Air Conditioning", "Music System", "Power Windows", "Clean Interiors", "First Aid Kit"],
    },
    {
        id: "toyota-innova",
        name: "Toyota Innova",
        category: "standard",
        image: "/images/vehicles/toyota-innova.jpg",
        images: [
            "/images/vehicles/toyota-innova.jpg",
            "/images/vehicles/toyota-innova.jpg",
            "/images/vehicles/toyota-innova.jpg",
        ],
        seats: 7,
        luggage: 4,
        ac: true,
        localPrice: 3500,
        outstationPrice: 16,
        description:
            "Spacious and reliable MPV, ideal for family outings and group travel. Offers excellent legroom and luggage space.",
        features: ["Dual AC", "Captain Seats (Optional)", "Bluetooth Audio", "Ample Luggage Space", "USB Charging"],
    },
    {
        id: "innova-crysta",
        name: "Innova Crysta",
        category: "luxury",
        image: "/images/vehicles/innova-crysta.jpg",
        images: [
            "/images/vehicles/innova-crysta.jpg",
            "/images/vehicles/innova-crysta.jpg",
            "/images/vehicles/innova-crysta.jpg",
        ],
        seats: 7,
        luggage: 4,
        ac: true,
        localPrice: 4500,
        outstationPrice: 20,
        description:
            "Premium variant with captain seats, ambient lighting, and superior ride comfort. Perfect for corporate travel and luxury trips.",
        features: ["Climate Control", "Premium Leather Seats", "Mood Lighting", "Touchscreen Infotainment", "Airbags & ABS"],
    },
    {
        id: "tempo-traveller",
        name: "Tempo Traveller",
        category: "standard",
        image: "/images/vehicles/tempo-traveller.jpg",
        images: [
            "/images/vehicles/tempo-traveller.jpg",
            "/images/vehicles/tempo-traveller.jpg",
            "/images/vehicles/tempo-traveller.jpg",
        ],
        seats: 12,
        luggage: 8,
        ac: true,
        localPrice: 6000,
        outstationPrice: 25,
        description:
            "Large group carrier with pushback seats, perfect for pilgrimages and team outings. Comfortable seating for long journeys.",
        features: ["Individual AC Vents", "Pushback Seats", "Sound System", "Video Player (Optional)", "Large Luggage Carrier"],
    },
];

// ── Routes ────────────────────────────────────────────────────
export interface Route {
    id: string;
    name: string;
    from: string;
    to: string;
    distance: string;
    duration: string;
    price: number;
    image: string;
    highlights: string[];
    description: string;
}

export const ROUTES: Route[] = [
    {
        id: "bangalore-mysore",
        name: "Mysore",
        from: "Bangalore",
        to: "Mysore",
        distance: "150 km",
        duration: "3 hrs",
        price: 3500,
        image: "/images/routes/mysore.jpg",
        highlights: ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens"],
        description:
            "Explore the royal city of Mysore with its magnificent palace, vibrant markets, and rich cultural heritage.",
    },
    {
        id: "bangalore-coorg",
        name: "Coorg",
        from: "Bangalore",
        to: "Coorg",
        distance: "265 km",
        duration: "5.5 hrs",
        price: 5500,
        image: "/images/routes/coorg.jpg",
        highlights: ["Abbey Falls", "Raja's Seat", "Coffee Plantations"],
        description:
            "Discover the Scotland of India — misty hills, aromatic coffee estates, and breathtaking waterfalls.",
    },
    {
        id: "bangalore-chikmagalur",
        name: "Chikmagalur",
        from: "Bangalore",
        to: "Chikmagalur",
        distance: "245 km",
        duration: "5 hrs",
        price: 5000,
        image: "/images/routes/chikmagalur.jpg",
        highlights: ["Mullayanagiri", "Baba Budangiri", "Coffee Museums"],
        description:
            "Journey to the birthplace of Indian coffee, surrounded by lush Western Ghats and serene landscapes.",
    },
    {
        id: "bangalore-hampi",
        name: "Hampi",
        from: "Bangalore",
        to: "Hampi",
        distance: "340 km",
        duration: "6 hrs",
        price: 6500,
        image: "/images/routes/hampi.jpg",
        highlights: ["Virupaksha Temple", "Vittala Temple", "Hampi Bazaar"],
        description:
            "Step into history at the UNESCO World Heritage ruins of the Vijayanagara Empire.",
    },
    {
        id: "bangalore-tirupati",
        name: "Tirupati",
        from: "Bangalore",
        to: "Tirupati",
        distance: "250 km",
        duration: "5 hrs",
        price: 5000,
        image: "/images/routes/tirupati.jpg",
        highlights: [
            "Tirumala Temple",
            "Sri Padmavathi Temple",
            "Talakona Waterfalls",
        ],
        description:
            "Embark on a spiritual pilgrimage to the richest temple in the world at Tirumala.",
    },
    {
        id: "bangalore-mangalore",
        name: "Mangalore",
        from: "Bangalore",
        to: "Mangalore",
        distance: "350 km",
        duration: "6.5 hrs",
        price: 6500,
        image: "/images/routes/mangalore.jpg",
        highlights: ["Panambur Beach", "Kadri Temple", "St. Aloysius Chapel"],
        description:
            "Coastal charm meets cultural heritage — explore pristine beaches and ancient temples.",
    },
    {
        id: "bangalore-udupi",
        name: "Udupi",
        from: "Bangalore",
        to: "Udupi",
        distance: "400 km",
        duration: "7 hrs",
        price: 7500,
        image: "/images/routes/udupi.jpg",
        highlights: [
            "Sri Krishna Temple",
            "Malpe Beach",
            "St. Mary's Island",
        ],
        description:
            "Temple town meets beach paradise with the iconic Krishna temple and crystal-clear waters.",
    },
    {
        id: "bangalore-wayanad",
        name: "Wayanad",
        from: "Bangalore",
        to: "Wayanad",
        distance: "280 km",
        duration: "5.5 hrs",
        price: 5500,
        image: "/images/routes/wayanad.jpg",
        highlights: ["Edakkal Caves", "Banasura Dam", "Chembra Peak"],
        description:
            "Kerala's green paradise — ancient caves, misty peaks, and lush wildlife sanctuaries.",
    },
    {
        id: "bangalore-shirdi",
        name: "Shirdi",
        from: "Bangalore",
        to: "Shirdi",
        distance: "640 km",
        duration: "10 hrs",
        price: 12000,
        image: "/images/routes/shirdi.jpg",
        highlights: [
            "Sai Baba Temple",
            "Shani Shingnapur",
            "Shirdi Rose Garden",
        ],
        description:
            "A devotional journey to the sacred Sai Baba temple — one of India's most revered pilgrimage sites.",
    },
    {
        id: "bangalore-rameshwaram",
        name: "Rameshwaram",
        from: "Bangalore",
        to: "Rameshwaram",
        distance: "570 km",
        duration: "9 hrs",
        price: 11000,
        image: "/images/routes/rameshwaram.jpg",
        highlights: [
            "Ramanathaswamy Temple",
            "Dhanushkodi",
            "Pamban Bridge",
        ],
        description:
            "Visit one of the sacred Char Dhams — where the sea meets ancient spirituality at India's tip.",
    },
];

// ── Reviews ───────────────────────────────────────────────────
export interface Review {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    text: string;
    trip: string;
    date: string;
}

export const REVIEWS: Review[] = [
    {
        id: "r1",
        name: "Laasya Academy",
        avatar: "LA",
        rating: 5,
        text: "We’ve worked with Mr. Prathap for years and he is hands-down the most reliable professional in the business. He is punctual, honest, and always brings a great energy to every trip. With highly maintained vehicles and the best drivers in the game, the service is consistently impeccable. If you want a stress-free travel experience, this is the only place to call!",
        trip: "",
        date: "Jan 2026",
    },
    {
        id: "r2",
        name: "Vijai Velu",
        avatar: "VV",
        rating: 5,
        text: "Known Pratap for a decade now and his service and quality are impeccable, hygiene of the vehicle is top notch and highly recommended. Used to engage him for personal travels but now he serves us on the corporate front, great travel partner to work with.",
        trip: "Family Trip",
        date: "Jan 2026",
    },
    {
        id: "r3",
        name: "Shashank U",
        avatar: "S",
        rating: 5,
        text: "We had a wonderful experience with Nayana tours & travels. Driver was incredibly professional, always punctual, and his knowledge of the local area was fantastic. He made us feel safe and comfortable throughout our trip, and his friendly and helpful attitude made the journey even more enjoyable. We would highly recommend this travels to anyone looking for a reliable and efficient experience.",
        trip: "Family Trip",
        date: "Dec 2025",
    },
    {
        id: "r4",
        name: "Prabhas KSP",
        avatar: "P",
        rating: 5,
        text: "Absolutely amazing experience with Nayana Tour & Travels From start to finish, everything was perfectly organized, the planning, communication, and execution were top-notch. The staff was friendly, and super helpful throughout the trip. All arrangements like accommodation, transport, and sightseeing were handled smoothly, making it a completely stress-free journey.",
        trip: "Bangalore → Mysore",
        date: "Feb 2026",
    },
    {
        id: "r5",
        name: "Mamta Kshtriya",
        avatar: "MK",
        rating: 5,
        text: "Had a good experience with the tour. The arrangements were well managed, and the staff was cooperative.",
        trip: "NTT Data Event",
        date: "Dec 2025",
    },
];

// ── Hero Slides ───────────────────────────────────────────────
export interface HeroSlide {
    image: string;
    title: string;
    subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
    {
        image: "/images/hero/hero-1.jpg",
        title: "Your Journey, Our Passion",
        subtitle:
            "Premium cab services across South India with 15+ years of trusted excellence.",
    },
    {
        image: "/images/hero/hero-2.jpg",
        title: "Explore South India",
        subtitle:
            "Curated routes to Mysore, Coorg, Hampi, and more — travel in comfort and style.",
    },
    {
        image: "/images/hero/hero-3.jpg",
        title: "Corporate Travel Experts",
        subtitle:
            "Reliable fleet management and dedicated transport solutions for businesses.",
    },
];
