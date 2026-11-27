export const siteData = {
  company: {
    name: "ASHVIN GLASS AND HONEYCOMB SERVICE",
    shortName: "Ashvin Glass & Honeycomb",
    founder: "Arjun Chakraborty",
    tagline: "Architectural Precision Glass & Premium Honeycomb Engineering",
    description:
      "Kolkata's trusted destination for precision UPVC & Aluminium doors & windows, bespoke luxury shower enclosures, touch-sensor LED mirrors, modern honeycomb partitions, durable mosquito screening systems, and heavy-duty polycarbonate sliding systems.",
    experienceBadge: "Master Craftsmanship in Kolkata",
    establishedLocation: "Garia, Kolkata, West Bengal",
  },

  contact: {
    phone: "9007249991",
    displayPhone: "+91 90072 49991",
    whatsapp: "919007249991",
    email: "arjun0103@yahoo.com",
    contactPerson: "Arjun Chakraborty",
    whatsappDefaultMessage: "Hello Arjun Ji, I am interested in your Glass & Honeycomb services in Kolkata. Please share details.",
  },

  location: {
    address: "36 GOSTATALA, TRIPTI KAMAL (3RD FLOOR), GARIA KOLKATA, South 24 Parganas, West Bengal, 700084",
    shortAddress: "36 Gostatala, Tripti Kamal (3rd Floor), Garia, Kolkata - 700084",
    area: "Garia, Kolkata",
    district: "South 24 Parganas",
    state: "West Bengal",
    pincode: "700084",
    // Embeddable Google Map search URL for Garia Kolkata
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14744.757303728984!2d88.3756858!3d22.4689255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0271295b922005%3A0xc47e30768c858be1!2sGaria%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    mapDirectUrl: "https://maps.google.com/?q=36+Gostatala+Garia+Kolkata+700084",
    businessHours: [
      { days: "Monday - Saturday", hours: "9:00 AM - 8:30 PM" },
      { days: "Sunday", hours: "10:00 AM - 5:00 PM (Site Visits On Appointment)" }
    ]
  },

  navigation: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ],

  stats: [
    { value: "100%", label: "Toughened Safety Glass", desc: "Grade-A certified hardware & temper" },
    { value: "Custom", label: "Architectural Fit", desc: "Laser-measured millimeter accuracy" },
    { value: "Rapid", label: "Installation & Service", desc: "Serving Kolkata & Greater Bengal" },
    { value: "Premium", label: "Honeycomb & UPVC", desc: "Durable, weatherproof & corrosion-proof" }
  ],

  // 4 Enhanced 16:9 Hero Images for smooth 3-second auto-cycle cinematic hero
  heroSlider: [
    {
      id: 1,
      image: "/images/hero-1.jpg",
      subtitle: "Bespoke Glass Cabinetry & Interior Glazing",
      title: "Luxury Aluminium & LED-Lit Glass Display Systems",
      description: "Custom black-framed architectural glass cabinets, backlit showcases, and precision interior glazing crafted for modern luxury homes.",
      tag: "Glass Cabinetry"
    },
    {
      id: 2,
      image: "/images/hero-2.jpg",
      subtitle: "Modern Illumination & Reflection",
      title: "Smart Backlit LED Mirrors & Designer Shower Enclosures",
      description: "Elevate bathrooms and vanity spaces with organic backlit LED mirrors, anti-fog technology, and frameless toughened glass cabins.",
      tag: "LED Mirrors & Shower"
    },
    {
      id: 3,
      image: "/images/hero-3.jpg",
      subtitle: "Frameless Bath Architecture",
      title: "Full-Height Toughened Glass Shower & Bath Partitions",
      description: "Certified 10mm-12mm tempered safety glass enclosures with matte black SS-304 patch fittings and watertight precision seals.",
      tag: "Shower Enclosures"
    },
    {
      id: 4,
      image: "/images/hero-4.jpg",
      subtitle: "Commercial & Residential Partitions",
      title: "Frameless Acoustic Glass Partitions & Double Doors",
      description: "Sleek executive office and residential glass partitions, heavy-duty aluminium framing, UPVC systems, and honeycomb solutions.",
      tag: "Glass Partitions"
    }
  ],

  services: [
    {
      id: "upvc-aluminium-doors-windows",
      title: "UPVC & Aluminium Doors & Windows",
      category: "Fenestration",
      tagline: "Soundproof, Weatherproof & Elegant Systems",
      description: "Engineered UPVC and heavy-gauge aluminium sliding, casement, and tilt-and-turn window and door systems designed for Kolkata's climate. Delivering maximum acoustic insulation, thermal comfort, multi-point lock security, and sleek architectural sightlines.",
      features: [
        "High acoustic & thermal insulation profiles",
        "Smooth multi-wheel sliding track mechanisms",
        "Corrosion-resistant powder coating & anodized finishes",
        "Double glazed unit (DGU) & toughened safety glass options"
      ],
      icon: "DoorClosed",
      featuredImage: "/images/pic1 (21).jpeg",
      galleryImages: ["/images/pic1 (21).jpeg", "/images/pic1 (9).jpeg", "/images/pic1 (17).jpeg", "/images/pic1 (36).jpeg"]
    },
    {
      id: "shower-enclosure",
      title: "Luxury Shower Enclosures",
      category: "Bath Architecture",
      tagline: "Frameless & Semi-Frameless Glass Cubicles",
      description: "Custom-built glass shower partitions, sliding cubicles, corner enclosures, and walk-in screens using 8mm to 12mm certified toughened safety glass with premium Grade 304 stainless steel and brass hardware.",
      features: [
        "10mm - 12mm certified tempered safety glass",
        "High-grade SS-304 water-tight seals & magnetic hinges",
        "Anti-limescale clear glass coating treatment",
        "Bespoke designs: L-shape, inline, sliding, and pivot"
      ],
      icon: "Bath",
      featuredImage: "/images/header-4.jpg",
      galleryImages: ["/images/pic1 (13).jpeg", "/images/pic1 (16).jpeg", "/images/pic1 (40).jpeg", "/images/pic1 (48).jpeg"]
    },
    {
      id: "led-mirrors",
      title: "Smart LED & Vanity Mirrors",
      category: "Reflective Aesthetics",
      tagline: "Backlit & Sensor-Activated Mirror Art",
      description: "Designer LED mirrors equipped with feather-touch sensors, anti-fog heating pads, dual-tone or warm-to-cool Kelvin dimmable backlighting, and copper-free float glass for distortion-free luxury reflection.",
      features: [
        "Smart touch on/off & Kelvin color temperature control",
        "Integrated defogger heating element",
        "High-CRI energy-efficient LED backlighting",
        "Custom shapes: Capsule, Organic, Circular, and Geometric"
      ],
      icon: "Sparkles",
      featuredImage: "/images/pic1 (40).jpeg",
      galleryImages: ["/images/pic1 (22).jpeg", "/images/pic1 (31).jpeg", "/images/pic1 (35).jpeg", "/images/pic1 (50).jpeg"]
    },
    {
      id: "glass-mirror-work",
      title: "Bespoke Glass & Mirror Works",
      category: "Custom Glass",
      tagline: "Lacquered Glass, Balcony Railings & Partitions",
      description: "Comprehensive architectural glass craftsmanship for residential and commercial interiors. From tinted wall mirrors, lacquered glass kitchen backsplashes, to toughened glass stair railings and office acoustic partitions.",
      features: [
        "Custom beveling, etching, and frosted privacy patterns",
        "Toughened glass railings with spigot & channel systems",
        "Colored lacquered glass for kitchen & wardrobe cladding",
        "Acoustic glass dividers for executive spaces"
      ],
      icon: "Layers",
      featuredImage: "/images/header-3.jpg",
      galleryImages: ["/images/pic1 (28).jpeg", "/images/pic1 (10).jpeg", "/images/pic1 (34).jpeg", "/images/pic1 (42).jpeg"]
    },
    {
      id: "honeycomb-partitions",
      title: "Honeycomb Partitions & Blinds",
      category: "Modular Screens",
      tagline: "Cellular Accordion & Retractable Privacy Screens",
      description: "State-of-the-art cellular honeycomb foldable doors, room dividers, and pleated blinds. Engineered for lightweight operation, superior sound dampening, space-saving collapsible folds, and refined modern aesthetics.",
      features: [
        "Cellular structure providing thermal and sound buffer",
        "Compact accordion folding with zero floor track obstruction",
        "Dust-resistant, washable fabric and metallic frame options",
        "Flexible partition for living halls, balconies, and bedrooms"
      ],
      icon: "Grid",
      featuredImage: "/images/pic1 (39).jpeg",
      galleryImages: ["/images/pic1 (39).jpeg", "/images/pic1 (41).jpeg", "/images/pic1 (43).jpeg", "/images/pic1 (55).jpeg"]
    },
    {
      id: "mosquito-nets",
      title: "Pleated & Barrier Mosquito Nets",
      category: "Insect Protection",
      tagline: "Invisible & High-Tensile Mesh Solutions",
      description: "Custom pleated retractable mosquito nets, sliding mesh frames, and magnetic barriers for UPVC & aluminium windows and French doors. Unobstructed airflow with zero compromise on insect protection.",
      features: [
        "Pleated polyester/fiberglass high-grade mesh",
        "Ultra-smooth cord-guided horizontal slide mechanism",
        "Wind-resistant caterpillar track system",
        "Custom colour-matched frames to blend seamlessly with decor"
      ],
      icon: "ShieldCheck",
      featuredImage: "/images/pic1 (18).jpeg",
      galleryImages: ["/images/pic1 (18).jpeg", "/images/pic1 (30).jpeg", "/images/pic1 (52).jpeg", "/images/pic1 (56).jpeg"]
    },
    {
      id: "polycarbonate-sliding",
      title: "Polycarbonate Sliding Systems",
      category: "Outdoor & Roofing",
      tagline: "Impact-Resistant Skylights & Balcony Enclosures",
      description: "Heavy-duty multi-wall and solid polycarbonate sliding enclosures for balconies, terrace skylights, veranda covers, and utility partitions. Shatterproof durability with UV protection and weather resilience.",
      features: [
        "Unbreakable, UV-resistant polycarbonate panels",
        "Heavy-duty powder-coated aluminium structural framing",
        "Waterproofing with EPDM rubber gasket sealing",
        "Ideal for terrace roofs, balconies, and exterior utility corridors"
      ],
      icon: "Sliders",
      featuredImage: "/images/pic1 (5).jpeg",
      galleryImages: ["/images/pic1 (5).jpeg", "/images/pic1 (7).jpeg", "/images/pic1 (19).jpeg", "/images/pic1 (24).jpeg"]
    }
  ],

  // Client's real videos in public/videos
  videos: [
    {
      id: "vid-1",
      title: "Polycarbonate Sliding System Demonstration",
      description: "Live site walkthrough demonstrating smooth track glide, weatherproof sealing, and durable polycarbonate sliding panels.",
      videoUrl: "/videos/polycarbonate-sliding.mp4",
      poster: "/images/pic1 (5).jpeg",
      tag: "Polycarbonate Sliding"
    },
    {
      id: "vid-2",
      title: "Honeycomb Partition & Folding Screen Operation",
      description: "Testing silky-smooth accordion folding mechanics, cellular thermal/acoustic insulation, and precision frame alignment.",
      videoUrl: "/videos/honeycomb-partition.mp4",
      poster: "/images/pic1 (41).jpeg",
      tag: "Honeycomb System"
    },
    {
      id: "vid-3",
      title: "Retractable Honeycomb & Mosquito Mesh Demonstration",
      description: "Silky-smooth horizontal slide testing of accordion pleated mesh and structural frame alignment.",
      videoUrl: "/videos/honeycomb-mosquito-net.mp4",
      poster: "/images/pic1 (18).jpeg",
      tag: "Honeycomb Mesh"
    }
  ],

  // Curated & accurately categorized client photos (best finished architectural works first)
  gallery: [
    { id: 1, src: "/images/hero-2.jpg", title: "Organic Backlit LED Mirror & Shower Enclosure", category: "Shower Enclosure" },
    { id: 2, src: "/images/header-4.jpg", title: "Seafoam-Teal Frameless Spider-Fitting Enclosure", category: "Shower Enclosure" },
    { id: 3, src: "/images/pic1 (40).jpeg", title: "Cloud-Shape Backlit Smart LED Vanity Mirror", category: "LED Mirrors" },
    { id: 4, src: "/images/hero-1.jpg", title: "LED-Lit Black-Framed Glass Display Cabinetry", category: "Glass Works" },
    { id: 5, src: "/images/header-5.jpg", title: "Outdoor Frameless Glass Pavilion & Pergola", category: "Glass Works" },
    { id: 6, src: "/images/hero-3.jpg", title: "Full-Height Frameless Shower & Matte Black Fittings", category: "Shower Enclosure" },
    { id: 7, src: "/images/header-6.jpg", title: "Neo-Angle Frameless Glass Shower Cabin", category: "Shower Enclosure" },
    { id: 8, src: "/images/hero-4.jpg", title: "Executive Frameless Glass Partition & Double Doors", category: "Glass Works" },
    { id: 9, src: "/images/header-3.jpg", title: "White LED Glass Cabinetry & Diamond Mirror Backsplash", category: "Glass Works" },
    { id: 10, src: "/images/header-2.jpg", title: "Brown LED Glass Cabinetry & Beveled Mirror Wall", category: "Glass Works" },
    { id: 11, src: "/images/header-1.jpg", title: "Frosted Toughened Glass Double Doors", category: "Glass Works" },
    { id: 12, src: "/images/pic1 (50).jpeg", title: "Blue Multi-Wall Polycarbonate Canopy Roof", category: "Polycarbonate & Glass" },
    { id: 13, src: "/images/pic1 (12).jpeg", title: "White UPVC Casement Glass Windows", category: "UPVC & Aluminium" },
    { id: 14, src: "/images/pic1 (22).jpeg", title: "UPVC Sliding Glass Window Assembly", category: "UPVC & Aluminium" },
    { id: 15, src: "/images/pic1 (35).jpeg", title: "Clear-Glazed UPVC Casement Window", category: "UPVC & Aluminium" },
    { id: 16, src: "/images/pic1 (48).jpeg", title: "UPVC Window with Integrated Exhaust Vent", category: "UPVC & Aluminium" },
    { id: 17, src: "/images/pic1 (13).jpeg", title: "Designer Bathroom LED Mirror & Shower Cabin", category: "LED Mirrors" },
    { id: 18, src: "/images/pic1 (9).jpeg", title: "Illuminated Crockery & Glass Showcase Cabinet", category: "Glass Works" },
    { id: 19, src: "/images/pic1 (45).jpeg", title: "Toughened Glass Shower & WC Partition", category: "Shower Enclosure" },
    { id: 20, src: "/images/pic1 (46).jpeg", title: "Frameless Bath Partition with Black Clamps", category: "Shower Enclosure" },
    { id: 21, src: "/images/pic1 (32).jpeg", title: "Corner Neo-Angle Glass Shower Enclosure", category: "Shower Enclosure" },
    { id: 22, src: "/images/pic1 (25).jpeg", title: "Commercial Toughened Glass Partition Wall", category: "Glass Works" },
    { id: 23, src: "/images/pic1 (37).jpeg", title: "Frosted Privacy Glass Partition Doors", category: "Glass Works" },
    { id: 24, src: "/images/pic1 (39).jpeg", title: "Diamond-Beveled Mirror & Glass Cabinet", category: "LED Mirrors" },
    { id: 25, src: "/images/pic1 (41).jpeg", title: "Modern White Glass-Front Pantry Showcase", category: "Glass Works" },
    { id: 26, src: "/images/pic1 (56).jpeg", title: "Architectural Glass Pergola Enclosure", category: "Polycarbonate & Glass" },
    { id: 27, src: "/images/pic1 (16).jpeg", title: "Custom Fabricated UPVC Window Frames", category: "UPVC & Aluminium" },
    { id: 28, src: "/images/pic1 (31).jpeg", title: "Multi-Size UPVC Door & Window Profiles", category: "UPVC & Aluminium" },
    { id: 29, src: "/images/pic1 (21).jpeg", title: "Heavy-Duty UPVC & Aluminium Door Frame", category: "UPVC & Aluminium" },
    { id: 30, src: "/images/pic1 (18).jpeg", title: "Retractable Pleated Mosquito Net System", category: "Honeycomb & Nets" },
    { id: 31, src: "/images/pic1 (30).jpeg", title: "Foldable Door Mosquito Barrier Mesh", category: "Honeycomb & Nets" },
    { id: 32, src: "/images/pic1 (43).jpeg", title: "Honeycomb Cellular Sliding Screen", category: "Honeycomb & Nets" },
    { id: 33, src: "/images/pic1 (52).jpeg", title: "High-Tensile Window Mosquito Screen", category: "Honeycomb & Nets" },
    { id: 34, src: "/images/pic1 (55).jpeg", title: "Honeycomb Accordion Room Partition", category: "Honeycomb & Nets" },
    { id: 35, src: "/images/pic1 (5).jpeg", title: "Polycarbonate Sliding Balcony Cover", category: "Polycarbonate & Glass" },
    { id: 36, src: "/images/pic1 (7).jpeg", title: "Weatherproof Polycarbonate Terrace Shade", category: "Polycarbonate & Glass" },
    { id: 37, src: "/images/pic1 (19).jpeg", title: "Impact-Resistant Polycarbonate Skylight", category: "Polycarbonate & Glass" },
    { id: 38, src: "/images/pic1 (24).jpeg", title: "Translucent Polycarbonate Partition Panel", category: "Polycarbonate & Glass" },
    { id: 39, src: "/images/pic1 (28).jpeg", title: "UPVC Window & Door Frame Assembly", category: "UPVC & Aluminium" },
    { id: 40, src: "/images/pic1 (10).jpeg", title: "Architectural Wall Mirror Cladding", category: "LED Mirrors" },
    { id: 41, src: "/images/pic1 (34).jpeg", title: "Fluted Decorative Glass Screen", category: "Glass Works" },
    { id: 42, src: "/images/pic1 (42).jpeg", title: "Office Toughened Glass Divider", category: "Glass Works" },
    { id: 43, src: "/images/pic1 (1).jpeg", title: "Precision Glass Edge Polishing", category: "Glass Works" },
    { id: 44, src: "/images/pic1 (2).jpeg", title: "Toughened Glass Window Unit", category: "UPVC & Aluminium" },
    { id: 45, src: "/images/pic1 (3).jpeg", title: "Interior Glass Partition Frame", category: "Glass Works" },
    { id: 46, src: "/images/pic1 (4).jpeg", title: "Custom Mirror Border Finishing", category: "LED Mirrors" },
    { id: 47, src: "/images/pic1 (6).jpeg", title: "Aluminium Track Sliding Frame", category: "UPVC & Aluminium" },
    { id: 48, src: "/images/pic1 (8).jpeg", title: "Safety Glazing Assembly", category: "Glass Works" },
    { id: 49, src: "/images/pic1 (11).jpeg", title: "Acoustic Glazing Seal Detail", category: "UPVC & Aluminium" },
    { id: 50, src: "/images/pic1 (14).jpeg", title: "Toughened Glass Panel Fitting", category: "Glass Works" },
    { id: 51, src: "/images/pic1 (15).jpeg", title: "Vanity Mirror Lighting Inspection", category: "LED Mirrors" },
    { id: 52, src: "/images/pic1 (17).jpeg", title: "Aluminium Casement Frame", category: "UPVC & Aluminium" },
    { id: 53, src: "/images/pic1 (20).jpeg", title: "Aluminium Sliding Sash Detail", category: "UPVC & Aluminium" },
    { id: 54, src: "/images/pic1 (23).jpeg", title: "Glass Door Floor Spring Mounting", category: "Glass Works" },
    { id: 55, src: "/images/pic1 (26).jpeg", title: "UPVC Window Locking Hardware", category: "UPVC & Aluminium" },
    { id: 56, src: "/images/pic1 (27).jpeg", title: "Polycarbonate Sheet Joint Profile", category: "Polycarbonate & Glass" },
    { id: 57, src: "/images/pic1 (29).jpeg", title: "Custom Beveled Wall Mirror", category: "LED Mirrors" },
    { id: 58, src: "/images/pic1 (33).jpeg", title: "Shower Header Bar Reinforcement", category: "Shower Enclosure" },
    { id: 59, src: "/images/pic1 (36).jpeg", title: "Panoramic Sliding Door Assembly", category: "UPVC & Aluminium" },
    { id: 60, src: "/images/pic1 (38).jpeg", title: "Aluminium Weatherstrip Alignment", category: "UPVC & Aluminium" },
    { id: 61, src: "/images/pic1 (44).jpeg", title: "Frosted Glass Privacy Panel", category: "Glass Works" },
    { id: 62, src: "/images/pic1 (47).jpeg", title: "Honeycomb Folding Screen Test", category: "Honeycomb & Nets" },
    { id: 63, src: "/images/pic1 (49).jpeg", title: "Architectural Mirror Framing", category: "LED Mirrors" },
    { id: 64, src: "/images/pic1 (51).jpeg", title: "Polycarbonate Weather Guard Fitting", category: "Polycarbonate & Glass" },
    { id: 65, src: "/images/pic1 (53).jpeg", title: "Insect Protection Track Assembly", category: "Honeycomb & Nets" },
    { id: 66, src: "/images/pic1 (54).jpeg", title: "Glass Handrail Precision Fixation", category: "Glass Works" }
  ],

  // Process / Why Choose Us
  process: [
    {
      step: "01",
      title: "On-Site Consultation & Precise Measurement",
      desc: "Arjun Chakraborty and our team visit your Kolkata site with laser measuring tools to evaluate architectural clearances and structural loads."
    },
    {
      step: "02",
      title: "Custom Engineering & Material Selection",
      desc: "Tailoring glass thickness (8mm-12mm toughened), premium aluminium/UPVC profiles, and honeycomb densities to match your design vision."
    },
    {
      step: "03",
      title: "Factory Fabrication & Quality Polishing",
      desc: "Computerized edge beveling, temper testing, and weather-seal pre-assembly ensure zero defects and immaculate finishing."
    },
    {
      step: "04",
      title: "Flawless Installation & Handover",
      desc: "Certified fitment with anti-vibration silicones, SS-304 hardware, and full testing of sliding and sensor mechanics before final delivery."
    }
  ],

  faq: [
    {
      q: "What types of glass are used for shower enclosures?",
      a: "We strictly use certified Grade-A 8mm to 12mm Toughened Safety Glass equipped with Grade 304 Stainless Steel or Solid Brass hinges and water-tight magnetic seals to guarantee maximum safety and durability."
    },
    {
      q: "How do your Honeycomb Mosquito Nets work?",
      a: "Our honeycomb mosquito nets feature pleated cellular mesh that smoothly glides along a low-profile aluminium frame. When retracted, the mesh collapses neatly into a slim cassette, preserving your views and natural ventilation."
    },
    {
      q: "Can LED mirrors be customized for custom bathroom dimensions?",
      a: "Yes! We manufacture LED mirrors in any bespoke dimension or shape (capsule, round, rectangular, arched, or organic). Options include warm/white dual Kelvin lighting, feather-touch dimmers, and anti-fog heating elements."
    },
    {
      q: "Do you provide on-site measurement and installation across Kolkata?",
      a: "Yes, our team is based in Garia, Kolkata, and provides complete on-site consultation, precision measurement, delivery, and installation throughout Kolkata, South 24 Parganas, and surrounding areas."
    },
    {
      q: "How do UPVC and Aluminium doors & windows help with noise and weather?",
      a: "Our UPVC and aluminium systems are engineered with multi-chamber profiles, EPDM airtight gaskets, and optional double-glazed units (DGU) that cut outside street noise by up to 70% and prevent rainwater leakage even during heavy monsoon downpours."
    }
  ]
};
