export interface ProjectItem {
  slug: string;
  title: string;
  city: string;
  category: "residential" | "commercial" | "wood";
  categoryLabel: string;
  serviceLabel: string;
  serviceHref: string;
  summary: string;
  customerNeeded: string;
  crewDid: string;
  image: string;
  imageAlt: string;
  beforeImage?: string;
  afterImage?: string;
  isDualAfter?: boolean;
  highlights: string[];
}

export const projectsData: ProjectItem[] = [
  {
    slug: "roof-soft-washing-toledo",
    title: "Asphalt Shingle Roof Soft Wash",
    city: "Toledo & Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Roof Cleaning",
    serviceHref: "/services/roof-cleaning",
    summary:
      "Removed heavy black Gloeocapsa magma algae streaks from an asphalt shingle roof using zero high pressure.",
    customerNeeded:
      "Dark black streaks and organic buildup were aging the home's roof prematurely and making the front elevation look worn.",
    crewDid:
      "Pre-soaked all foundation shrubs and flower beds with fresh water, applied a calibrated low-pressure soft wash solution across the shingles to kill algae at the root, and rinsed gutters and trim spotless without loosening granules.",
    image: "/images/all-american-roof-before-after.webp",
    imageAlt: "Before and after roof soft washing removing black streaks in Toledo, Ohio",
    highlights: [
      "Zero high-pressure wands used on asphalt shingles",
      "Full fresh-water pre-soak and post-rinse on all perimeter landscaping",
      "Restored clean, uniform shingle color in a single visit",
    ],
  },
  {
    slug: "1500-vehicle-fleet-wash-toledo",
    title: "1,500-Vehicle Commercial Fleet Wash & Detail",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Truck & Fleet Washing",
    serviceHref: "/services/truck-washing",
    summary:
      "Large-scale on-site exterior washing and interior vacuuming across a 1,500-vehicle commercial fleet in Toledo.",
    customerNeeded:
      "A high-volume commercial lot needed 1,500 vehicles cleaned inside and out on a strict schedule without moving units off site.",
    crewDid:
      "Mobilized our commercial wash crew directly to the lot, systematically vacuuming interiors and washing exteriors across all 1,500 vehicles with consistent quality control and zero disruption to lot operations.",
    image: "/images/all-american-project-toledo-truck.webp",
    imageAlt: "1,500-vehicle commercial fleet washing project in Toledo, Ohio by All American Soft Wash LLC",
    highlights: [
      "1,500 commercial vehicles washed and interior-vacuumed on site",
      "Structured bay-by-bay workflow to keep commercial lot traffic moving",
      "Proves crew capacity for large regional fleet and dealership contracts",
    ],
  },
  {
    slug: "vinyl-siding-house-soft-wash",
    title: "Vinyl Siding House Soft Wash",
    city: "Maumee & Toledo, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/services/house-washing",
    summary:
      "Lifted thick green algae and mildew from north-facing vinyl siding with low-pressure soft washing.",
    customerNeeded:
      "Heavy green algae and mildew had spread across the shaded vinyl siding, dulling the home's curb appeal.",
    crewDid:
      "Pre-watered surrounding plants, applied biodegradable soft wash detergents at garden-hose pressure to neutralize algae spores, and completed a thorough spot-free fresh-water rinse across siding, soffits, and trim.",
    image: "/images/work/siding-house-wash-after.webp",
    imageAlt: "Clean vinyl siding after soft washing in Maumee and Toledo, Ohio",
    beforeImage: "/images/work/siding-house-wash-before.webp",
    afterImage: "/images/work/siding-house-wash-after.webp",
    highlights: [
      "Same-angle before and after transformation",
      "Safe low-pressure application that never forces water behind siding laps",
      "Surrounding shrubs and turf rinsed thoroughly before and after",
    ],
  },
  {
    slug: "commercial-tanker-fleet-toledo",
    title: "Commercial Tanker & Winter Brine Fleet Wash",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Truck & Fleet Washing",
    serviceHref: "/services/truck-washing",
    summary:
      "Neutralized corrosive Ohio winter road salt, brine, and diesel film on commercial tanker trucks.",
    customerNeeded:
      "Heavy winter road salt and highway grime were dulling painted surfaces and accelerating frame corrosion on commercial tankers.",
    crewDid:
      "Applied commercial fleet degreasers and salt-neutralizing wash solutions on site, lifting road film cleanly off painted tanks, chrome, and undercarriages.",
    image: "/images/all-american-truck-before-after.webp",
    imageAlt: "Before and after commercial tanker truck washing in Toledo, Ohio",
    highlights: [
      "Removes corrosive winter road salt and highway brine",
      "On-site washing eliminates driver downtime and wash-bay trips",
      "Safe for fleet decals, chrome, and polished aluminum",
    ],
  },
  {
    slug: "driveway-surface-cleaning-maumee",
    title: "Residential Driveway Surface Cleaning",
    city: "Maumee, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Driveway Washing",
    serviceHref: "/services/driveway-washing",
    summary:
      "Commercial rotary surface cleaning erased winter grime and dark organic staining in about two hours.",
    customerNeeded:
      "Years of dark organic algae, tire marks, and winter salt residue made the concrete driveway look blotchy and slippery.",
    crewDid:
      "Pre-treated organic stains, ran a commercial rotary surface cleaner for even, streak-free passes across every concrete slab, and post-treated the concrete for a bright, uniform finish.",
    image: "/images/work/driveway-wash-after.webp",
    imageAlt: "Bright clean concrete driveway after rotary surface cleaning in Maumee, Ohio",
    beforeImage: "/images/work/driveway-wash-before.webp",
    afterImage: "/images/work/driveway-wash-after.webp",
    highlights: [
      "Zero zebra striping thanks to commercial rotary surface cleaning",
      "Completed in roughly two hours with clean border edging",
      "Optional penetrating concrete sealing available after drying",
    ],
  },
  {
    slug: "brick-retaining-wall-toledo",
    title: "Brick Retaining Wall & Concrete Apron Soft Wash",
    city: "Toledo & Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Patio & Masonry Cleaning",
    serviceHref: "/services/patio-cleaning",
    summary:
      "Cleared thick black biofilm and moss from brick retaining walls and concrete curbing without etching mortar.",
    customerNeeded:
      "Shaded brick retaining walls and driveway curbing were coated in black algae and moss that risked mortar erosion if blasted with high pressure.",
    crewDid:
      "Used low-pressure masonry soft washing to dissolve deep-pore biofilm from the brick faces and concrete caps while keeping every mortar joint intact and adjacent grass protected.",
    image: "/images/work/brick-wall-after-1.webp",
    imageAlt: "Clean brick retaining wall after soft washing in Toledo, Ohio",
    beforeImage: "/images/work/brick-wall-before-1.webp",
    afterImage: "/images/work/brick-wall-after-1.webp",
    highlights: [
      "Protects brick mortar joints from high-pressure etching",
      "Restores natural brick color and clean concrete capstones",
      "Adjacent lawn and hostas protected with fresh-water pre-soak",
    ],
  },
  {
    slug: "brick-wall-side-elevation-toledo",
    title: "Brick Wall Side-Elevation Restoration",
    city: "Toledo, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/services/house-washing",
    summary:
      "Deep-pore brick cleaning along shaded driveway borders while keeping adjacent lawn and shrubs safe.",
    customerNeeded:
      "Heavy dark algae streaking along the shaded side elevation of a brick retaining wall.",
    crewDid:
      "Treated the masonry with calibrated soft wash solution, allowed proper dwell time for deep-pore lifting, and rinsed clean down to the driveway edge.",
    image: "/images/work/brick-wall-after-2.webp",
    imageAlt: "Brick retaining wall side elevation after soft washing in Toledo, Ohio",
    beforeImage: "/images/work/brick-wall-before-2.webp",
    afterImage: "/images/work/brick-wall-after-2.webp",
    highlights: [
      "Clears deep-pore organic staining on porous brick",
      "Zero mortar blowouts or wand marks",
      "Safe around bordering grass and foundation plants",
    ],
  },
  {
    slug: "deck-washing-wood-staining-perrysburg",
    title: "Deck Washing & Penetrating Wood Stain",
    city: "Perrysburg & Maumee, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Wood Staining",
    serviceHref: "/services/wood-staining",
    summary:
      "Washed and brightened weathered wood decking, then applied a rich penetrating stain for multi-season UV protection.",
    customerNeeded:
      "Sun-weathered deck boards needed deep cleaning and fresh stain to protect the wood before Northwest Ohio freeze-thaw cycles.",
    crewDid:
      "Gently washed and brightened the wood grain without splintering fibers, allowed proper dry time, and applied an even penetrating wood stain across the deck surface while protecting the white railings.",
    image: "/images/work/deck-stained-after.webp",
    imageAlt: "Freshly stained wood deck in Perrysburg, Ohio by All American Soft Wash LLC",
    beforeImage: "/images/work/deck-washed-before-stain.webp",
    afterImage: "/images/work/deck-stained-after.webp",
    highlights: [
      "Low-pressure wood prep prevents board furring and splintering",
      "Penetrating stain highlights natural grain and blocks UV moisture",
      "Clean masking around white vinyl railings",
    ],
  },
  {
    slug: "commercial-storefront-wash-sylvania",
    title: "Commercial Storefront & Sidewalk Wash",
    city: "Toledo & Sylvania, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Storefront Washing",
    serviceHref: "/services/storefront-washing",
    summary:
      "Off-hours retail walkway and entryway cleaning for Jersey Mike's and adjacent storefront suites.",
    customerNeeded:
      "High-traffic food-service entryways had dark foot-traffic grime and spills that needed off-hours cleaning before morning customers arrived.",
    crewDid:
      "Scheduled work outside business hours, pre-treated entry concrete, and rotary-washed the storefront sidewalks so customers walked into a spotless entrance.",
    image: "/images/work/storefront-jersey-mikes-1.webp",
    imageAlt: "Commercial storefront sidewalk cleaning in Sylvania and Toledo, Ohio",
    beforeImage: "/images/work/storefront-jersey-mikes-1.webp",
    afterImage: "/images/work/storefront-jersey-mikes-2.webp",
    isDualAfter: true,
    highlights: [
      "Completed off-hours with zero disruption to retail customers",
      "Commercial rotary surface cleaning for even sidewalk brightness",
      "Available on monthly or quarterly commercial maintenance schedules",
    ],
  },
  {
    slug: "shingle-roof-soft-wash-perrysburg",
    title: "Shingle Roof Soft Wash Restoration",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Roof Cleaning",
    serviceHref: "/services/roof-cleaning",
    summary:
      "Treated architectural shingle roof showing spotless gray shingles and clean ridge vents with zero pressure damage.",
    customerNeeded:
      "Organic streaks and moss patches were spreading across the shaded slopes of a Perrysburg shingle roof.",
    crewDid:
      "Applied a low-pressure roof soft wash treatment across the entire roof plane, neutralizing algae and moss while preserving shingle granules and flashing.",
    image: "/images/work/roof-soft-wash-after.webp",
    imageAlt: "Clean shingle roof after soft washing in Perrysburg, Ohio",
    highlights: [
      "Spotless gray shingles and clean ridge vents",
      "Manufacturer-recommended no-pressure cleaning method",
      "Extends roof curb appeal without premature replacement",
    ],
  },
  {
    slug: "multi-unit-steel-plant-washing-toledo",
    title: "Multi-Unit & Industrial Steel Plant Washing",
    city: "Toledo & Perrysburg, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Building Washing",
    serviceHref: "/services/building-washing",
    summary:
      "Commercial exterior soft washing including multi-story apartments and no-drain Toledo steel facilities.",
    customerNeeded:
      "Commercial facility managers needed large-scale exterior and interior-bay washing, including an industrial Toledo steel plant with no floor drains.",
    crewDid:
      "Executed controlled-water soft washing and commercial exterior cleaning tailored to strict industrial drainage constraints and multi-story building access.",
    image: "/images/all-american-commercial-building-washing-toledo.webp",
    imageAlt: "Commercial building and industrial facility washing in Toledo and Perrysburg, Ohio",
    highlights: [
      "Controlled water management for facilities without floor drains",
      "Ground-controlled multi-story soft wash reach",
      "Flexible scheduling for tenants and plant operations",
    ],
  },
  {
    slug: "pergola-wood-staining-sylvania",
    title: "Cedar Pergola & Exterior Wood Staining",
    city: "Sylvania, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Wood Staining",
    serviceHref: "/services/wood-staining",
    summary:
      "Fresh penetrating stain coat applied to a backyard cedar pergola after gentle wood brightening.",
    customerNeeded:
      "A backyard cedar pergola had faded in direct sun and needed thorough prep and fresh protective stain.",
    crewDid:
      "Gently washed the weathered cedar, let it dry to optimal moisture levels, and applied an even penetrating stain across rafters, posts, and trim.",
    image: "/images/all-american-wood-staining-toledo.webp",
    imageAlt: "Cedar pergola wood staining in Sylvania, Ohio by All American Soft Wash LLC",
    highlights: [
      "Gentle brightening restores cedar tone before staining",
      "Even, drip-free application across overhead beams and posts",
      "Shields outdoor wood against UV graying and moisture",
    ],
  },
  {
    slug: "exterior-home-painting-perrysburg",
    title: "Prep-First Exterior Home Painting",
    city: "Perrysburg, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Exterior Painting",
    serviceHref: "/services/exterior-painting",
    summary:
      "Full exterior residential painting backed by soft wash surface prep for crisp, lasting paint adhesion.",
    customerNeeded:
      "Weathered exterior siding and trim needed full cleaning and a fresh, durable coat of paint from a single crew.",
    crewDid:
      "Soft-washed the exterior first to remove chalking and mildew, prepped and masked trim lines, and applied weather-resistant exterior coatings.",
    image: "/images/all-american-exterior-painting-toledo.webp",
    imageAlt: "Exterior residential painting in Perrysburg, Ohio by All American Soft Wash LLC",
    highlights: [
      "Soft wash surface prep included before painting",
      "One local crew handles both exterior cleaning and painting",
      "Crisp trim lines and clean job-site wrap-up",
    ],
  },
  {
    slug: "mobile-soft-wash-rig-perrysburg",
    title: "Commercial-Grade Soft Wash Rig",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/services/house-washing",
    summary:
      "Self-contained commercial proportioning rig serving residential and commercial jobs across 11 Ohio and Michigan cities.",
    customerNeeded:
      "Consistent low-pressure cleaning chemistry for delicate roofs, siding, and multi-story buildings.",
    crewDid:
      "Built and operate a dedicated commercial soft wash trailer with calibrated proportioning valves, buffer tanks, and commercial rotary surface cleaners.",
    image: "/images/all-american-truck-trailer.webp",
    imageAlt: "All American Soft Wash LLC wrapped service truck and commercial soft wash trailer in Perrysburg, Ohio",
    highlights: [
      "Calibrated chemical proportioning tailored to each surface",
      "High-flow rinse pumps for thorough plant and landscaping protection",
      "Equipped for both residential homes and large commercial sites",
    ],
  },
];
