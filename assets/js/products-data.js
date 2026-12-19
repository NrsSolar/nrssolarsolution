/**
 * NRS Solar Solution — Product & Service Catalog Data
 * Populated directly from NRS Trade Brochure (PDF) and verified site assets.
 */

window.NRS_CONFIG = {
  companyName: "NRS Solar Solution",
  website: "www.nrssolarsolution.com",
  email: "info.nrssolarsolution@gmail.com",
  contacts: {
    products: {
      name: "Pramod Kansara",
      role: "Product Trading & Bulk Inquiries",
      phoneDisplay: "+91 8488953026",
      phoneTel: "+918488953026",
      whatsapp: "918488953026"
    },
    rooftop: {
      name: "Amit Vyas",
      role: "Rooftop & Commercial Projects",
      phoneDisplay: "+91 88663 89038",
      phoneTel: "+918866389038",
      whatsapp: "918866389038"
    },
    alternate: {
      phoneDisplay: "+91-7014877536",
      phoneTel: "+917014877536"
    }
  }
};

window.NRS_SERVICES = [
  {
    id: "trading",
    title: "Solar Product Trading",
    shortDesc:
      "Bulk and retail supply of electrical enclosures, solar connectors, ACDB & DCDB boxes, SPDs, Polycab solar cables, and mounting hardware.",
    image: "assets/images/optimized/service-trading.jpg",
    badge: "Bulk & Retail",
    highlights: [
      "ACDB & DCDB Boxes (1 kW to 100 kW) with Havells, L&T, and C&S Electric options",
      "AC & DC Protection: MCBs, Fuses, and SPDs (Sighter, Sibass, Finder, Havells)",
      "Polycab EN & Type-1 DC solar cables, AC cables, earthing & LA aluminium cables",
      "SS 304 J-Bolts, Anchor Fasteners, Aluminium Clamps, Base Plates & PVC conduit fittings",
      "Ready dispatch from Ahmedabad (Gujarat) and Sirohi (Rajasthan) with competitive dealer rates"
    ],
    contactKey: "products",
    ctaLabel: "WhatsApp for Bulk Rates"
  },
  {
    id: "installation",
    title: "Rooftop & Commercial Installation",
    shortDesc:
      "End-to-end site assessment, custom system design, DISCOM approvals, net-metering coordination, and professional commissioning.",
    image: "assets/images/optimized/service-installation.jpg",
    badge: "Turnkey EPC",
    highlights: [
      "Detailed roof survey, shadow analysis, and custom 3D system sizing",
      "Residential, commercial, and industrial rooftop solar plants",
      "DISCOM documentation, approvals, and net-metering support",
      "Quality-tested mounting structures, wiring, earthing, and lightning arresters",
      "Safe installation and performance testing by experienced technicians"
    ],
    contactKey: "rooftop",
    ctaLabel: "Book a Site Survey"
  },
  {
    id: "maintenance",
    title: "Maintenance & Cleaning",
    shortDesc:
      "Scheduled solar panel cleaning, preventive electrical checks, fault diagnostics, and commercial plant O&M to protect your generation.",
    image: "assets/images/optimized/service-maintenance.jpg",
    secondaryImage: "assets/images/optimized/service-cleaning.jpg",
    badge: "Annual O&M",
    highlights: [
      "Professional soft-brush solar panel cleaning to remove dust and bird droppings",
      "Preventive inspection of ACDB/DCDB enclosures, MCBs, SPDs, and connectors",
      "String voltage, inverter health, and earthing continuity checks",
      "Rapid troubleshooting and component replacement support",
      "Customized quarterly and annual O&M plans for commercial solar plants"
    ],
    contactKey: "rooftop",
    ctaLabel: "Schedule Maintenance"
  }
];

window.NRS_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "acdb-dcdb", label: "ACDB & DCDB" },
  { id: "mounting", label: "Mounting Hardware" },
  { id: "protection", label: "MCB & Protection" },
  { id: "cables", label: "Solar Cables" },
  { id: "conduit", label: "PVC & Conduit" }
];

/**
 * Initial 6 core products appear first on "All", followed by the complete
 * brochure catalog (with interactive variant switchers for ACDB/DCDB combos
 * and J-Bolts so every single brochure image is cleanly showcased).
 */
window.NRS_PRODUCTS = [
  // --- Core Featured 6 (Matching Prompt Checklist) ---
  {
    id: "acdb-box",
    name: "ACDB Box",
    category: "acdb-dcdb",
    brand: "Havells / L&T / C&S",
    spec: "1 kW to 100 kW ACDB available",
    moq: "Single & Three Phase options",
    tag: "Popular",
    image: "assets/images/products/acdb-box.jpg"
  },
  {
    id: "dcdb-box",
    name: "DCDB Box",
    category: "acdb-dcdb",
    brand: "Havells / L&T / C&S",
    spec: "1 kW to 100 kW DCDB available",
    moq: "600V / 1000V DC protection",
    tag: "Popular",
    image: "assets/images/products/dcdb-box.jpg"
  },
  {
    id: "anchor-fastener",
    name: "Anchor Fastener Bolt",
    category: "mounting",
    brand: "Standard Grade",
    spec: "Size: M10 × 100 mm heavy-duty",
    moq: "Minimum Quantity: 1,000 Pcs",
    tag: "Bulk Supply",
    image: "assets/images/products/anchor-fastener-m10x100.png"
  },
  {
    id: "j-bolt-ss304",
    name: "J-Bolt (SS 304)",
    category: "mounting",
    brand: "SS 304",
    spec: "Corrosion-resistant solar mounting bolt",
    moq: "Minimum Quantity: 1,000 Pcs",
    tag: "Bulk Supply",
    defaultVariant: 0,
    variants: [
      {
        label: "55×40×25 mm",
        spec: "SS 304 · 55 × 40 × 25 mm",
        inquiryName: "J-Bolt SS 304 (55×40×25 mm)",
        image: "assets/images/products/j-bolt-55x40x25.png"
      },
      {
        label: "75×40×25 mm",
        spec: "SS 304 · 75 × 40 × 25 mm",
        inquiryName: "J-Bolt SS 304 (75×40×25 mm)",
        image: "assets/images/products/j-bolt-75x40x25.png"
      }
    ]
  },
  {
    id: "mid-clamp-25mm",
    name: "Aluminium Mid Clamp & End Clamp",
    category: "mounting",
    brand: "Standard Aluminium",
    spec: "25 mm frame profile · Corrosion-free",
    moq: "Available for order inquiry",
    tag: "In Stock",
    defaultVariant: 0,
    variants: [
      {
        label: "Mid Clamp 25 mm",
        spec: "Aluminium Mid Clamp (25 mm)",
        inquiryName: "Aluminium Mid Clamp (25 mm)",
        image: "assets/images/products/mid-clamp-25mm.png"
      },
      {
        label: "End Clamp 25 mm",
        spec: "Aluminium End Clamp (25 mm)",
        inquiryName: "Aluminium End Clamp (25 mm)",
        image: "assets/images/products/end-clamp-25mm.png"
      }
    ]
  },
  {
    id: "ac-dc-mcb",
    name: "AC MCB & DC MCB",
    category: "protection",
    brand: "Havells / C&S / L&T",
    spec: "Single Phase & Three Phase available",
    moq: "Available for order inquiry",
    tag: "In Stock",
    image: "assets/images/products/ac-dc-mcb.jpg"
  },

  // --- Brochure ACDB & DCDB Combo Packs (14 exact brochure photos via SPD variants!) ---
  {
    id: "acdb-combo-1-6-fuse",
    name: "ACDB + DCDB Combo (1–6 kW)",
    category: "acdb-dcdb",
    brand: "MCB: Havells",
    spec: "AC-MCB & DC-Fuse configuration",
    moq: "Select SPD brand below",
    tag: "Combo Offer",
    defaultVariant: 0,
    variants: [
      {
        label: "Sighter SPD",
        spec: "AC-MCB & DC-Fuse · MCB: Havells · SPD: Sighter",
        inquiryName: "ACDB+DCDB Combo (1–6 kW, AC-MCB & DC-Fuse, SPD: Sighter)",
        image: "assets/images/products/acdb-combo-1-6kw-fuse-sighter.png"
      },
      {
        label: "Sibass SPD",
        spec: "AC-MCB & DC-Fuse · MCB: Havells · SPD: Sibass",
        inquiryName: "ACDB+DCDB Combo (1–6 kW, AC-MCB & DC-Fuse, SPD: Sibass)",
        image: "assets/images/products/acdb-combo-1-6kw-fuse-sibass.png"
      },
      {
        label: "Finder SPD",
        spec: "AC-MCB & DC-Fuse · MCB: Havells · SPD: Finder",
        inquiryName: "ACDB+DCDB Combo (1–6 kW, AC-MCB & DC-Fuse, SPD: Finder)",
        image: "assets/images/products/acdb-combo-1-6kw-fuse-finder.png"
      },
      {
        label: "Havells SPD",
        spec: "AC-MCB & DC-Fuse · MCB: Havells · SPD: Havells",
        inquiryName: "ACDB+DCDB Combo (1–6 kW, AC-MCB & DC-Fuse, SPD: Havells)",
        image: "assets/images/products/acdb-combo-1-6kw-fuse-havells.png"
      }
    ]
  },
  {
    id: "acdb-combo-6-10-fuse",
    name: "ACDB + DCDB Combo (6–10 kW)",
    category: "acdb-dcdb",
    brand: "MCB: Havells",
    spec: "AC-MCB & DC-Fuse configuration",
    moq: "Select SPD brand below",
    tag: "Combo Offer",
    defaultVariant: 0,
    variants: [
      {
        label: "Sighter SPD",
        spec: "AC-MCB & DC-Fuse · MCB: Havells · SPD: Sighter",
        inquiryName: "ACDB+DCDB Combo (6–10 kW, AC-MCB & DC-Fuse, SPD: Sighter)",
        image: "assets/images/products/acdb-combo-6-10kw-fuse-sighter.png"
      },
      {
        label: "Finder SPD",
        spec: "AC-MCB & DC-Fuse · MCB: Havells · SPD: Finder",
        inquiryName: "ACDB+DCDB Combo (6–10 kW, AC-MCB & DC-Fuse, SPD: Finder)",
        image: "assets/images/products/acdb-combo-6-10kw-fuse-finder.png"
      },
      {
        label: "Havells SPD",
        spec: "AC-MCB & DC-Fuse · MCB: Havells · SPD: Havells",
        inquiryName: "ACDB+DCDB Combo (6–10 kW, AC-MCB & DC-Fuse, SPD: Havells)",
        image: "assets/images/products/acdb-combo-6-10kw-fuse-havells.png"
      }
    ]
  },
  {
    id: "acdb-combo-1-6-mcb",
    name: "ACDB + DCDB Combo (1–6 kW, Dual MCB)",
    category: "acdb-dcdb",
    brand: "MCB: Havells",
    spec: "MCB & MCB configuration",
    moq: "Select SPD brand below",
    tag: "Combo Offer",
    defaultVariant: 0,
    variants: [
      {
        label: "Sighter SPD",
        spec: "MCB & MCB · MCB: Havells · SPD: Sighter",
        inquiryName: "ACDB+DCDB Combo (1–6 kW, MCB & MCB, SPD: Sighter)",
        image: "assets/images/products/acdb-combo-1-6kw-mcb-sighter.png"
      },
      {
        label: "Sibass SPD",
        spec: "MCB & MCB · MCB: Havells · SPD: Sibass",
        inquiryName: "ACDB+DCDB Combo (1–6 kW, MCB & MCB, SPD: Sibass)",
        image: "assets/images/products/acdb-combo-1-6kw-mcb-sibass.png"
      },
      {
        label: "Finder SPD",
        spec: "MCB & MCB · MCB: Havells · SPD: Finder",
        inquiryName: "ACDB+DCDB Combo (1–6 kW, MCB & MCB, SPD: Finder)",
        image: "assets/images/products/acdb-combo-1-6kw-mcb-finder.png"
      },
      {
        label: "Havells SPD",
        spec: "MCB & MCB · MCB: Havells · SPD: Havells",
        inquiryName: "ACDB+DCDB Combo (1–6 kW, MCB & MCB, SPD: Havells)",
        image: "assets/images/products/acdb-combo-1-6kw-mcb-havells.png"
      }
    ]
  },
  {
    id: "acdb-combo-6-10-mcb",
    name: "ACDB + DCDB Combo (6–10 kW, Dual MCB)",
    category: "acdb-dcdb",
    brand: "MCB: Havells",
    spec: "MCB & MCB configuration",
    moq: "Select SPD brand below",
    tag: "Combo Offer",
    defaultVariant: 0,
    variants: [
      {
        label: "Sighter SPD",
        spec: "MCB & MCB · MCB: Havells · SPD: Sighter",
        inquiryName: "ACDB+DCDB Combo (6–10 kW, MCB & MCB, SPD: Sighter)",
        image: "assets/images/products/acdb-combo-6-10kw-mcb-sighter.png"
      },
      {
        label: "Finder SPD",
        spec: "MCB & MCB · MCB: Havells · SPD: Finder",
        inquiryName: "ACDB+DCDB Combo (6–10 kW, MCB & MCB, SPD: Finder)",
        image: "assets/images/products/acdb-combo-6-10kw-mcb-finder.png"
      },
      {
        label: "Havells SPD",
        spec: "MCB & MCB · MCB: Havells · SPD: Havells",
        inquiryName: "ACDB+DCDB Combo (6–10 kW, MCB & MCB, SPD: Havells)",
        image: "assets/images/products/acdb-combo-6-10kw-mcb-havells.png"
      }
    ]
  },
  {
    id: "dcdb-5-10-2in2out",
    name: "DCDB (5–10 kW, 2 In 2 Out)",
    category: "protection",
    brand: "MCB: Havells · 500V/600V DC",
    spec: "MCB + SPD & Fuse options",
    moq: "Available for order inquiry",
    tag: "Commercial",
    defaultVariant: 0,
    variants: [
      {
        label: "MCB + Sighter SPD",
        spec: "2 In 2 Out · MCB: Havells 500V DC · SPD: Sighter 600V DC",
        inquiryName: "DCDB 5–10 kW (2 In 2 Out, MCB + Sighter 600V DC SPD)",
        image: "assets/images/products/dcdb-5-10kw-mcb-spd.png"
      },
      {
        label: "MCB + Finder SPD + Fuse",
        spec: "2 In 2 Out · MCB: Havells 500V DC · SPD: Finder 600V DC + Fuse",
        inquiryName: "DCDB 5–10 kW (2 In 2 Out, MCB + Finder 600V DC SPD + Fuse)",
        image: "assets/images/products/dcdb-5-10kw-mcb-spd-fuse.png"
      }
    ]
  },

  // --- Brochure Mounting Structure ---
  {
    id: "base-plate",
    name: "Base Plate (125 × 125 × 3 mm)",
    category: "mounting",
    brand: "Standard",
    spec: "125 × 125 × 3 mm mounting base plate",
    moq: "Available for order inquiry",
    image: "assets/images/products/base-plate-125x125x3.png"
  },

  // --- Brochure Solar Cables (Page 6) ---
  {
    id: "dc-cable-2-5-en",
    name: "DC Cable 2.5 sq mm EN (Black & Red)",
    category: "cables",
    brand: "Polycab",
    spec: "EN-standard solar DC cable · Black & Red",
    moq: "Coil / bulk inquiry",
    image: "assets/images/products/dc-cable-2-5sqmm-en.png"
  },
  {
    id: "dc-cable-4-en",
    name: "DC Cable 4 sq mm EN (Black & Red)",
    category: "cables",
    brand: "Polycab",
    spec: "EN-standard solar DC cable · Black & Red",
    moq: "Coil / bulk inquiry",
    image: "assets/images/products/dc-cable-4sqmm-en.png"
  },
  {
    id: "dc-cable-4-type1",
    name: "DC Cable 4 sq mm Type 1 (Black & Red)",
    category: "cables",
    brand: "Polycab",
    spec: "Type 1 solar DC cable · Black & Red",
    moq: "Coil / bulk inquiry",
    image: "assets/images/products/dc-cable-4sqmm-type1.png"
  },
  {
    id: "ac-cable-2-5-1c",
    name: "AC Cable 2.5 sq mm 1C (Black & Red)",
    category: "cables",
    brand: "Polycab",
    spec: "Single core FR AC cable · Black & Red",
    moq: "Coil / bulk inquiry",
    image: "assets/images/products/ac-cable-2-5sqmm-1c.png"
  },
  {
    id: "ac-cable-4-1c",
    name: "AC Cable 4 sq mm 1C (Black & Red)",
    category: "cables",
    brand: "Polycab",
    spec: "Single core AC cable · Black & Red",
    moq: "Coil / bulk inquiry",
    image: "assets/images/products/ac-cable-4sqmm-1c.png"
  },
  {
    id: "earthing-cable-4",
    name: "Earthing Cable 4 sq mm",
    category: "cables",
    brand: "Standard",
    spec: "Green insulated copper earthing cable",
    moq: "Coil / bulk inquiry",
    image: "assets/images/products/earthing-cable-4sqmm.png"
  },
  {
    id: "aluminium-cable-16-la",
    name: "16 sq mm Aluminium Cable for LA",
    category: "cables",
    brand: "Standard",
    spec: "For Lightning Arrester (LA) grounding",
    moq: "Available for order inquiry",
    image: "assets/images/products/aluminium-cable-16sqmm-la.png"
  },

  // --- Brochure PVC & Conduit Accessories (Pages 7–8) ---
  {
    id: "pvc-conduit-25",
    name: "PVC Conduit Pipe (25 mm × 2 mm)",
    category: "conduit",
    brand: "Maruti",
    spec: "Rigid white solar wiring conduit pipe",
    moq: "Bundle / bulk inquiry",
    image: "assets/images/products/pvc-conduit-pipe-25mm.png"
  },
  {
    id: "pvc-elbow-25",
    name: "PVC Elbow (25 mm, White)",
    category: "conduit",
    brand: "Maxcel",
    spec: "25 mm white conduit bend fitting",
    moq: "Pack / bulk inquiry",
    image: "assets/images/products/pvc-elbow-25mm.png"
  },
  {
    id: "pvc-tee-25",
    name: "PVC Tee (25 mm, White)",
    category: "conduit",
    brand: "Maxcel",
    spec: "25 mm white 3-way conduit tee",
    moq: "Pack / bulk inquiry",
    image: "assets/images/products/pvc-tee-25mm.png"
  },
  {
    id: "p-clip-saddle-25",
    name: "P-Clip / Saddle (25 mm)",
    category: "conduit",
    brand: "Standard",
    spec: "25 mm conduit clamp with nail",
    moq: "Pack / bulk inquiry",
    image: "assets/images/products/p-clip-saddle-25mm.png"
  },
  {
    id: "flexible-pipe-25",
    name: "Flexible Pipe (25 mm)",
    category: "conduit",
    brand: "Standard",
    spec: "Corrugated white flexible conduit",
    moq: "Roll / bulk inquiry",
    image: "assets/images/products/flexible-pipe-25mm.png"
  }
];
