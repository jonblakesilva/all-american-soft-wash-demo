// ─── Business Configuration ───────────────────────────────────────────────────
// All American Soft Wash LLC, Perrysburg & Greater Toledo, OH + Southeast MI

export const business = {
  // ── Identity ──
  name: "All American Soft Wash LLC",
  shortName: "All American Soft Wash",
  founder: "Ryan Taber",
  tagline:
    "Low-pressure soft washing, architectural exterior care, and commercial surface restoration across Northwest Ohio and Southeast Michigan.",
  niche: "Soft Washing & Exterior Care",
  yearFounded: 2021,
  licenseNumber: "", // Confirm license details with owner before displaying

  // ── Contact ──
  phone: "(419) 705-1144",
  phoneRaw: "4197051144",
  schemaPhone: "(419) 705-1144",
  email: "info@allamericansoftwashllc.com",

  // ── Hours (optional) ──
  hours: [] as string[], // Confirm exact operating hours with owner before adding to schema

  // ── Location ──
  // Contact page shows city and ZIP only; street address omitted pending owner confirmation.
  city: "Perrysburg",
  metro: "Toledo",
  state: "OH",
  zip: "43551",
  serviceRadius: "Northwest Ohio & Southeast Michigan",
  lat: 41.557,
  lng: -83.6272,

  // ── Google ──
  placeId: "",
  googleMapsUrl: "https://maps.app.goo.gl/zKAJGhekH9V98oki7",

  // ── Brand & Hero Media ──
  logo: "/images/all-american-soft-wash-logo.webp",
  heroImage: "/images/all-american-hero-estate.webp",
  heroImageAlt:
    "Freshly soft-washed luxury brick and white siding home in Perrysburg, Ohio",

  // ── Links ──
  bookingUrl: "/contact-us",
  reviewUrl: "https://g.page/r/CdWQ5KYrPYFfEBM/review",
  storeUrl: "",

  // ── Social ──
  socials: {
    facebook: "https://www.facebook.com/allamericansoftwashohio",
    instagram: "https://www.instagram.com/allamericansoftwashllc/",
    google: "https://maps.app.goo.gl/zKAJGhekH9V98oki7",
    yelp: "https://www.yelp.com/biz/all-american-soft-wash-perrysburg",
    nextdoor: "",
    tiktok: "",
    youtube: "https://www.youtube.com/@allamericansoftwashllc",
  },

  // ── Trust / SEO signals ──
  // Keep showRatingInSchema false until live Google count and rating are verified by owner.
  reviewCount: 35,
  rating: "5.0",
  showRatingInSchema: false,
  priceRange: "$$",
  guaranteeText: "Plant-Safe Soft Wash Process",
  ctaProof: ["35+ 5-Star Google Reviews", "100+ Families & Businesses Helped", "Free Written Estimates"],

  // ── Quick-stats (verifiable business facts) ──
  stats: {
    familiesAndBusinessesHelped: 100,
    fiveStarGoogleReviews: 35,
    fleetVehiclesSingleProject: 1500,
    servicesOffered: 19,
    yearsInBusiness: 5,
    citiesServed: 11,
  },

  // ── Optional pages ──
  optionalPages: {
    emergency: false,
    offers: false,
    financing: false,
  },

  // ── Services (short list for footer) ──
  primaryServices: [
    "House Washing",
    "Roof Soft Washing",
    "Driveway & Concrete Cleaning",
    "Commercial Building Washing",
    "Deck & Wood Staining",
    "Exterior & Interior Painting",
  ],

  // ── Complete service dropdown options for all quote & contact forms ──
  formServices: [
    "House Washing",
    "Roof Soft Washing",
    "Driveway & Concrete Cleaning",
    "Gutter Cleaning",
    "Window Cleaning",
    "Patio Cleaning",
    "Deck & Wood Staining",
    "Commercial Building Washing",
    "Commercial / HOA / Fleet",
    "Exterior & Interior Painting",
    "Other / Not sure",
  ],

  // ── Home page FAQs ──
  faqs: [
    {
      question: "What is the difference between soft washing and high-pressure washing?",
      answer:
        "Soft washing uses biodegradable cleaning solutions at low pressure to eliminate algae, mildew, and organic staining at the root without etching siding, stripping paint, or loosening roof shingles. High-pressure surface cleaning is reserved for durable concrete driveways, walkways, and commercial flatwork.",
    },
    {
      question: "How do you protect plants, landscaping, and delicate trim during a wash?",
      answer:
        "Before any treatment begins, our crew pre-soaks surrounding shrubbery, flower beds, and lawn edges with fresh water, covers sensitive plantings when needed, and performs a thorough post-wash rinse so your landscaping stays healthy.",
    },
    {
      question: "Are the black streaks on my roof dirt or something else?",
      answer:
        "Those dark streaks are Gloeocapsa magma, a hardy algae that feeds on the limestone filler inside asphalt shingles. Our no-pressure roof soft wash neutralizes the growth safely without voiding shingle warranties or dislodging protective granules.",
    },
    {
      question: "Which Ohio and Michigan communities do you serve?",
      answer:
        "Based in Perrysburg, OH, we serve Toledo, Sylvania, Maumee, Bowling Green, Monclova, and Waterville in Ohio, along with Ann Arbor, Temperance, Lambertville, and Bedford Township in Southeast Michigan.",
    },
    {
      question: "Do you handle commercial buildings, fleets, and multi-unit properties?",
      answer:
        "Yes. Our commercial division handles multi-story apartment complexes, storefronts, industrial steel facilities, and commercial truck fleets with flexible scheduling to minimize disruption to tenants and operations.",
    },
    {
      question: "Do you also offer wood staining, painting, and exterior touch-ups?",
      answer:
        "Yes. Alongside soft washing and pressure washing, All American Soft Wash LLC provides deck and pergola staining, concrete sealing, interior and exterior painting, and light handyman services so one trusted crew can restore your property.",
    },
  ],
};
