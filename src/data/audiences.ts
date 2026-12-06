export interface AudienceSegment {
  slug: string;
  name: string;
  shortTitle: string;
  titleTag: string;
  metaDescription: string;
  icon: string;
  image: string;
  imageAlt: string;
  summary: string;
  intro: string;
  challenges: string[];
  services: { label: string; href: string }[];
  steps: { title: string; body: string; icon: string }[];
  faqs: { question: string; answer: string }[];
}

export const audiences: AudienceSegment[] = [
  {
    slug: "residential",
    name: "Residential Homeowners",
    shortTitle: "Residential",
    titleTag: "Residential Soft Washing",
    metaDescription:
      "Plant-safe house washing, roof soft washing, driveway cleaning, wood staining, and exterior painting for Perrysburg and Toledo homeowners.",
    icon: "lucide:home",
    image: "/images/all-american-hero-estate.webp",
    imageAlt: "Freshly soft-washed luxury residence in Perrysburg, Ohio",
    summary:
      "Tailored low-pressure soft washing, roof restoration, wood staining, and painting that protect custom homes and landscaping.",
    intro:
      "Homeowners across Perrysburg, Maumee, Sylvania, and Ann Arbor trust our crew to protect siding, shingles, stonework, and mature landscaping while restoring bright architectural curb appeal.",
    challenges: [
      "Green algae creeping up north-facing vinyl, brick, or stucco elevations",
      "Black Gloeocapsa magma roof streaks aging shingles years ahead of schedule",
      "Winter road salt residue pitting driveways and front walkways",
      "Gray, sun-weathered cedar decks, fences, and pergolas needing restoration",
    ],
    services: [
      { label: "House Washing", href: "/residential-pressure-washing/house-washing" },
      { label: "Roof Cleaning", href: "/residential-pressure-washing/roof-cleaning" },
      { label: "Driveway Washing", href: "/residential-pressure-washing/driveway-washing" },
      { label: "Window Cleaning", href: "/residential-pressure-washing/window-cleaning" },
      { label: "Wood Staining", href: "/residential-pressure-washing/wood-staining" },
      { label: "Exterior Painting", href: "/residential-pressure-washing/exterior-painting" },
    ],
    steps: [
      {
        title: "Property Walkthrough & Written Quote",
        body: "We evaluate your siding, roof pitch, concrete, and landscaping to provide a clear, itemized written estimate.",
        icon: "lucide:clipboard-check",
      },
      {
        title: "Plant Pre-Soak & Low-Pressure Wash",
        body: "Every shrub and garden bed is thoroughly watered before calibrated soft wash solutions safely lift algae at the root.",
        icon: "lucide:droplets",
      },
      {
        title: "Spot-Free Rinse & Final Inspection",
        body: "We rinse windows, trim, and walkways clean and review the finished property with you before leaving.",
        icon: "lucide:sparkles",
      },
    ],
    faqs: [
      {
        question: "Do I need to be home during my house or roof wash?",
        answer:
          "No. As long as exterior water spigots are accessible, windows are closed, and pets are indoors, we can complete your service and send photo updates.",
      },
      {
        question: "Can I bundle house washing, roof cleaning, and driveway washing?",
        answer:
          "Yes. Many Perrysburg and Toledo homeowners bundle exterior services in a single visit to save time and keep every surface uniformly clean.",
      },
    ],
  },
  {
    slug: "commercial",
    name: "Commercial Properties & Facilities",
    shortTitle: "Commercial",
    titleTag: "Commercial Exterior Cleaning",
    metaDescription:
      "Scheduled commercial building washing, storefront cleaning, dumpster pad sanitation, graffiti removal, and fleet washing across Toledo and Perrysburg.",
    icon: "lucide:building-2",
    image: "/images/all-american-commercial-building-washing-toledo.webp",
    imageAlt: "Commercial building soft washing in Toledo and Perrysburg, Ohio",
    summary:
      "Off-hours building washes, retail storefronts, industrial facilities, and commercial fleets kept spotless without interrupting operations.",
    intro:
      "From retail storefronts in Sylvania to industrial steel facilities in Toledo with strict water-management needs, we partner with business owners and facility directors on dependable exterior maintenance.",
    challenges: [
      "Stained retail entryways, gum buildup, and weathered awnings deterring foot traffic",
      "Industrial facilities with no floor drains requiring controlled wash execution",
      "Grease, odor, and sanitation concerns around restaurant or plaza dumpster pads",
      "Road salt and diesel film dulling branded commercial delivery fleets",
    ],
    services: [
      { label: "Commercial Building Washing", href: "/commercial-pressure-washing/building-washing" },
      { label: "Storefront Washing", href: "/commercial-pressure-washing/storefront-washing" },
      { label: "Dumpster Pad Cleaning", href: "/commercial-pressure-washing/dumpster-pad-cleaning" },
      { label: "Graffiti Removal", href: "/commercial-pressure-washing/graffiti-removal" },
      { label: "Commercial Painting", href: "/commercial-pressure-washing/commercial-painting" },
      { label: "Commercial Fleet Washing", href: "/commercial-pressure-washing/truck-washing" },
    ],
    steps: [
      {
        title: "Site Scope & Compliance Plan",
        body: "We walk your facility, plan off-hours access, cone off pedestrian zones, and account for drainage requirements.",
        icon: "lucide:map",
      },
      {
        title: "Off-Hours Commercial Execution",
        body: "Our crew completes building washes, concrete flatwork, or fleet washes cleanly with minimal operational disruption.",
        icon: "lucide:building-2",
      },
      {
        title: "Recurring Maintenance Cadence",
        body: "Lock in monthly, quarterly, or seasonal service schedules with consistent invoicing and photo verification.",
        icon: "lucide:calendar-check",
      },
    ],
    faqs: [
      {
        question: "Can you wash commercial storefronts before we open?",
        answer:
          "Yes. We routinely schedule early-morning, evening, or weekend commercial washes so customer entrances stay clear during business hours.",
      },
      {
        question: "Do you handle industrial sites with limited drainage?",
        answer:
          "Yes. Our crew has direct experience washing industrial facilities in Toledo without standard floor drains using controlled water management.",
      },
    ],
  },
  {
    slug: "hoas",
    name: "HOAs & Neighborhood Associations",
    shortTitle: "HOAs",
    titleTag: "HOA Exterior Washing",
    metaDescription:
      "Multi-building soft washing, entrance monuments, clubhouses, sidewalks, and community fencing care for HOAs in Perrysburg, Sylvania, and Toledo.",
    icon: "lucide:trees",
    image: "/images/all-american-house-washing-toledo.webp",
    imageAlt: "HOA community exterior soft washing in Perrysburg, Ohio",
    summary:
      "Coordinated neighborhood soft washing for entrance monuments, clubhouses, common sidewalks, and phased resident exterior care.",
    intro:
      "HOA boards and community managers rely on predictable budgets, clear resident communication, and uniform visual standards. We handle common-area assets and multi-home community programs cleanly.",
    challenges: [
      "Algae-streaked entrance signs, stone monuments, and perimeter vinyl fencing",
      "Slick concrete walkways, pool decks, and clubhouse patios creating slip risks",
      "Coordinating phased washing across dozens of residences without resident friction",
      "Needing one vendor for soft washing, wood staining, and exterior touch-up painting",
    ],
    services: [
      { label: "House Washing", href: "/residential-pressure-washing/house-washing" },
      { label: "Fence Cleaning", href: "/residential-pressure-washing/fence-cleaning" },
      { label: "Patio Cleaning", href: "/residential-pressure-washing/patio-cleaning" },
      { label: "Concrete Sealing", href: "/residential-pressure-washing/concrete-sealing" },
      { label: "Wood Staining", href: "/residential-pressure-washing/wood-staining" },
      { label: "Commercial Building Washing", href: "/commercial-pressure-washing/building-washing" },
    ],
    steps: [
      {
        title: "Board-Ready Proposal & Phasing Map",
        body: "We deliver a clear itemized proposal separating common areas, monuments, and residential phases for board approval.",
        icon: "lucide:file-text",
      },
      {
        title: "Resident Notice & Clean Staging",
        body: "We provide simple prep notices for residents and work zone-by-zone with uniformed crews and tidy hose routing.",
        icon: "lucide:users",
      },
      {
        title: "Board Walkthrough & Annual Plan",
        body: "Upon completion, we walk the community with your manager and outline optional multi-year reserve-friendly upkeep.",
        icon: "lucide:check-circle-2",
      },
    ],
    faqs: [
      {
        question: "Can you clean HOA entrance monuments, clubhouses, and perimeter fences together?",
        answer:
          "Yes. Grouping common-area stone signs, clubhouses, pool decks, and community fences into one mobilization lowers overall cost for the association.",
      },
      {
        question: "Do you provide board-ready itemized quotes for annual budget planning?",
        answer:
          "Yes. We provide clear line-item estimates tailored for HOA board packets and multi-year maintenance schedules.",
      },
    ],
  },
  {
    slug: "condos",
    name: "Condos & Multi-Family Apartments",
    shortTitle: "Condos & Apartments",
    titleTag: "Condo & Apartment Washing",
    metaDescription:
      "Multi-story apartment and condo soft washing, breezeway cleaning, gutter clearing, and common-area painting in Perrysburg and Toledo, OH.",
    icon: "lucide:building",
    image: "/images/all-american-project-sylvania-storefront.webp",
    imageAlt: "Multi-family condo and apartment exterior maintenance in Northwest Ohio",
    summary:
      "Multi-story building soft washing, breezeways, stairwells, gutters, and resident-friendly scheduling for apartment and condo communities.",
    intro:
      "Clean exteriors boost leasing velocity and resident pride. From multi-building apartment complexes in Perrysburg to townhome condominiums in Sylvania and Maumee, we keep multi-family properties spotless.",
    challenges: [
      "Green algae on upper-story siding and soffits that standard ladders cannot reach safely",
      "Cobwebs, spills, and winter salt buildup across breezeways and entry landings",
      "Overflowing multi-unit gutters staining fascia boards and eroding mulch beds",
      "Keeping parking areas accessible and residents informed throughout project days",
    ],
    services: [
      { label: "Commercial Building Washing", href: "/commercial-pressure-washing/building-washing" },
      { label: "Gutter Cleaning", href: "/residential-pressure-washing/gutter-cleaning" },
      { label: "Driveway Washing", href: "/residential-pressure-washing/driveway-washing" },
      { label: "Window Cleaning", href: "/residential-pressure-washing/window-cleaning" },
      { label: "Dumpster Pad Cleaning", href: "/commercial-pressure-washing/dumpster-pad-cleaning" },
      { label: "Commercial Painting", href: "/commercial-pressure-washing/commercial-painting" },
    ],
    steps: [
      {
        title: "Building-by-Building Audit",
        body: "We map every building elevation, breezeway, water source, and parking area to build a smooth daily schedule.",
        icon: "lucide:clipboard-list",
      },
      {
        title: "Ground-Controlled Multi-Story Soft Wash",
        body: "Our commercial soft wash rigs reach upper stories safely from the ground, protecting balconies, trim, and plantings.",
        icon: "lucide:droplets",
      },
      {
        title: "Property Manager Sign-Off",
        body: "We inspect every building entry, sidewalk, and dumpster enclosure with your on-site team before closing out.",
        icon: "lucide:award",
      },
    ],
    faqs: [
      {
        question: "How do you clean 2- and 3-story apartment buildings safely?",
        answer:
          "We use commercial low-pressure soft wash systems engineered to apply and rinse cleaning solutions cleanly from the ground, minimizing heavy lift disruption.",
      },
      {
        question: "Can we schedule buildings in phases across multiple days?",
        answer:
          "Yes. Phased building schedules keep resident parking open and make it easy for your office to post clear notices.",
      },
    ],
  },
  {
    slug: "municipalities",
    name: "Municipalities & Public Facilities",
    shortTitle: "Municipalities",
    titleTag: "Municipal Exterior Cleaning",
    metaDescription:
      "Surface-safe exterior washing, graffiti removal, public walkway cleaning, and fleet washing for Northwest Ohio and Southeast Michigan municipalities.",
    icon: "lucide:landmark",
    image: "/images/all-american-project-toledo-truck.webp",
    imageAlt: "Municipal and commercial fleet and facility washing in Toledo, Ohio",
    summary:
      "Public buildings, park pavilions, civic walkways, rapid graffiti removal, and municipal fleet washing with disciplined safety protocols.",
    intro:
      "Public works departments, schools, parks, and civic buildings demand dependable crews who respect public spaces, work cleanly around foot traffic, and document every phase clearly.",
    challenges: [
      "Algae and grime darkening civic brick facades, libraries, and park pavilions",
      "Rapid graffiti removal needed on public walls, bridges, and concrete structures",
      "Slippery moss and winter salt buildup on high-traffic municipal sidewalks and plazas",
      "Road grime and salt corrosion on public-works trucks and utility fleets",
    ],
    services: [
      { label: "Commercial Building Washing", href: "/commercial-pressure-washing/building-washing" },
      { label: "Graffiti Removal", href: "/commercial-pressure-washing/graffiti-removal" },
      { label: "Commercial Fleet Washing", href: "/commercial-pressure-washing/truck-washing" },
      { label: "Patio Cleaning", href: "/residential-pressure-washing/patio-cleaning" },
      { label: "Concrete Sealing", href: "/residential-pressure-washing/concrete-sealing" },
      { label: "Commercial Painting", href: "/commercial-pressure-washing/commercial-painting" },
    ],
    steps: [
      {
        title: "Scope Specification & Clear Quote",
        body: "We review facility access, safety perimeters, and biodegradable chemistry specifications for transparent approval.",
        icon: "lucide:shield-check",
      },
      {
        title: "Low-Disruption Public-Space Work",
        body: "Work zones are clearly marked and scheduled during low-traffic windows to keep citizens and staff safe.",
        icon: "lucide:landmark",
      },
      {
        title: "Completion Documentation",
        body: "We deliver clean final inspections and optional seasonal maintenance agreements for parks, buildings, and fleets.",
        icon: "lucide:file-check-2",
      },
    ],
    faqs: [
      {
        question: "Are your soft wash solutions safe around public parks and landscaping?",
        answer:
          "Yes. We use biodegradable exterior cleaning solutions paired with thorough fresh-water pre-soaking and post-rinsing around public turf and plantings.",
      },
      {
        question: "Can you respond quickly to graffiti on civic brick or concrete?",
        answer:
          "Yes. Fast removal helps prevent repeat tagging, and we match our remover chemistry to porous masonry or painted steel to avoid etching.",
      },
    ],
  },
];
