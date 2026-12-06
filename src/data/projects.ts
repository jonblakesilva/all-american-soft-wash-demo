export interface ProjectItem {
  slug: string;
  title: string;
  seoTitle: string;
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
  featured?: boolean;
  highlights: string[];
}

export const projectsData: ProjectItem[] = [
  // ── Featured Lead Projects (with exact original /our-work slugs) ──
  {
    slug: "roof-cleaning-in-toledo-ohio",
    title: "Asphalt Shingle Roof Cleaning in Toledo, OH",
    seoTitle: "Toledo Shingle Roof Soft Wash",
    city: "Toledo, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Roof Cleaning",
    serviceHref: "/residential-pressure-washing/roof-cleaning",
    summary:
      "Removed heavy black Gloeocapsa magma algae streaks from a Toledo asphalt shingle roof using zero high pressure.",
    customerNeeded:
      "Dark black streaks and organic buildup were aging the home's roof prematurely and dulling front curb appeal.",
    crewDid:
      "Pre-soaked all foundation shrubs and flower beds with fresh water, applied a calibrated low-pressure soft wash solution across the shingles to kill algae at the root, and rinsed gutters and trim spotless without loosening granules.",
    image: "/images/all-american-roof-before-after.webp",
    imageAlt: "Before and after roof soft washing removing black streaks in Toledo, Ohio",
    featured: true,
    highlights: [
      "Zero high-pressure wands used on asphalt shingles",
      "Full fresh-water pre-soak and post-rinse on perimeter landscaping",
      "Restored clean, uniform shingle color in a single visit",
    ],
  },
  {
    slug: "truck-washing-in-toledo-ohio",
    title: "1,500-Vehicle Commercial Fleet & Truck Washing in Toledo, OH",
    seoTitle: "1,500-Vehicle Fleet Wash Toledo",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Truck Washing",
    serviceHref: "/commercial-pressure-washing/truck-washing",
    summary:
      "Large-scale on-site exterior washing and interior vacuuming across a 1,500-vehicle commercial fleet in Toledo.",
    customerNeeded:
      "A high-volume commercial lot in Toledo needed 1,500 vehicles cleaned inside and out on a strict schedule without moving units off site.",
    crewDid:
      "Mobilized our commercial wash crew directly to the lot, systematically vacuuming interiors and washing exteriors across all 1,500 vehicles with consistent quality control and zero disruption to lot operations.",
    image: "/images/all-american-project-toledo-truck.webp",
    imageAlt: "1,500-vehicle commercial fleet washing project in Toledo, Ohio by All American Soft Wash LLC",
    featured: true,
    highlights: [
      "1,500 commercial vehicles washed and interior-vacuumed on site",
      "Structured bay-by-bay workflow to keep lot operations moving",
      "Proven crew capacity for regional fleet and dealership contracts",
    ],
  },
  {
    slug: "house-wash-in-maumee-oh",
    title: "Vinyl Siding House Wash in Maumee, OH",
    seoTitle: "Vinyl Siding Wash in Maumee, OH",
    city: "Maumee, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/residential-pressure-washing/house-washing",
    summary:
      "Lifted thick green algae and mildew from north-facing vinyl siding in Maumee with low-pressure soft washing.",
    customerNeeded:
      "Heavy green algae and mildew had spread across the shaded vinyl siding, making the home look weathered.",
    crewDid:
      "Pre-watered surrounding plants, applied biodegradable soft wash detergents at garden-hose pressure to neutralize algae spores, and completed a spot-free fresh-water rinse across siding, soffits, and trim.",
    image: "/images/work/siding-house-wash-after.webp",
    imageAlt: "Clean vinyl siding after house soft washing in Maumee, Ohio",
    beforeImage: "/images/work/siding-house-wash-before.webp",
    afterImage: "/images/work/siding-house-wash-after.webp",
    featured: true,
    highlights: [
      "Same-angle before and after vinyl siding transformation",
      "Safe low-pressure application that never forces water behind siding laps",
      "Surrounding shrubs and turf rinsed thoroughly before and after",
    ],
  },
  {
    slug: "driveway-cleaning-in-maumee-ohio",
    title: "Driveway Cleaning in Maumee, OH",
    seoTitle: "Driveway Cleaning in Maumee, OH",
    city: "Maumee, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Driveway Washing",
    serviceHref: "/residential-pressure-washing/driveway-washing",
    summary:
      "Commercial rotary surface cleaning erased winter grime and dark organic staining from a Maumee concrete driveway.",
    customerNeeded:
      "Years of dark organic algae, tire marks, and winter salt residue made the concrete driveway look blotchy and slippery.",
    crewDid:
      "Pre-treated organic stains, ran a commercial rotary surface cleaner for even streak-free passes across every concrete slab, and post-treated the concrete for a bright, uniform finish.",
    image: "/images/work/driveway-wash-after.webp",
    imageAlt: "Bright clean concrete driveway after surface cleaning in Maumee, Ohio",
    beforeImage: "/images/work/driveway-wash-before.webp",
    afterImage: "/images/work/driveway-wash-after.webp",
    featured: true,
    highlights: [
      "Zero zebra striping thanks to commercial rotary surface cleaning",
      "Completed in roughly two hours with clean border edging",
      "Optional penetrating concrete sealing available after drying",
    ],
  },
  {
    slug: "deck-restoration-perrysburg-ohio",
    title: "Deck Restoration in Perrysburg, OH",
    seoTitle: "Deck Restoration Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Deck Cleaning & Wood Staining",
    serviceHref: "/residential-pressure-washing/deck-cleaning",
    summary:
      "Washed, brightened, and restored weathered wood decking in Perrysburg with a rich penetrating wood stain.",
    customerNeeded:
      "Sun-weathered deck boards needed deep algae removal, brightening, and fresh stain before Ohio freeze-thaw cycles.",
    crewDid:
      "Gently washed and brightened the wood grain without splintering fibers, allowed proper dry time, and applied an even penetrating wood stain while masking the white railings.",
    image: "/images/work/deck-stained-after.webp",
    imageAlt: "Restored and freshly stained wood deck in Perrysburg, Ohio",
    beforeImage: "/images/work/deck-washed-before-stain.webp",
    afterImage: "/images/work/deck-stained-after.webp",
    featured: true,
    highlights: [
      "Low-pressure wood prep prevents board furring and splintering",
      "Penetrating stain highlights natural grain and blocks UV moisture",
      "Clean masking around white vinyl railings",
    ],
  },
  {
    slug: "store-front-washing-in-sylvania-ohio",
    title: "Storefront Washing in Sylvania, OH",
    seoTitle: "Storefront Wash in Sylvania, OH",
    city: "Sylvania, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Storefront Washing",
    serviceHref: "/commercial-pressure-washing/storefront-washing",
    summary:
      "Off-hours retail walkway and storefront entryway cleaning in Sylvania for spotless customer entrances.",
    customerNeeded:
      "High-traffic retail entryways had dark foot-traffic grime and spills that needed off-hours cleaning before morning customers arrived.",
    crewDid:
      "Scheduled work outside business hours, pre-treated entry concrete, and rotary-washed the storefront sidewalks so customers walked into a clean entrance.",
    image: "/images/work/storefront-jersey-mikes-1.webp",
    imageAlt: "Commercial storefront sidewalk cleaning in Sylvania, Ohio",
    beforeImage: "/images/work/storefront-jersey-mikes-1.webp",
    afterImage: "/images/work/storefront-jersey-mikes-2.webp",
    isDualAfter: true,
    featured: true,
    highlights: [
      "Completed off-hours with zero disruption to retail customers",
      "Commercial rotary surface cleaning for even sidewalk brightness",
      "Available on monthly or quarterly maintenance schedules",
    ],
  },
  {
    slug: "stone-oak-concrete-wall-holland-ohio",
    title: "Brick & Concrete Retaining Wall Soft Wash in Holland, OH",
    seoTitle: "Stone Oak Wall Wash Holland, OH",
    city: "Holland, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Patio & Masonry Cleaning",
    serviceHref: "/residential-pressure-washing/patio-cleaning",
    summary:
      "Cleared thick black biofilm and moss from retaining walls and concrete curbing near Stone Oak in Holland without etching mortar.",
    customerNeeded:
      "Shaded masonry retaining walls and concrete curbing were coated in black algae and moss that risked mortar erosion under high pressure.",
    crewDid:
      "Used low-pressure masonry soft washing to dissolve deep-pore biofilm from brick and concrete faces while keeping every mortar joint intact and adjacent grass protected.",
    image: "/images/work/brick-wall-after-1.webp",
    imageAlt: "Clean masonry retaining wall and concrete apron after soft washing in Holland, Ohio",
    beforeImage: "/images/work/brick-wall-before-1.webp",
    afterImage: "/images/work/brick-wall-after-1.webp",
    featured: true,
    highlights: [
      "Protects mortar joints from high-pressure etching",
      "Restores natural brick and concrete cap color",
      "Adjacent lawn and landscaping pre-soaked and post-rinsed",
    ],
  },
  {
    slug: "roof-cleaning-in-perrysburg-ohio",
    title: "Roof Cleaning in Perrysburg, OH",
    seoTitle: "Roof Cleaning in Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Roof Cleaning",
    serviceHref: "/residential-pressure-washing/roof-cleaning",
    summary:
      "Low-pressure asphalt shingle roof cleaning in Perrysburg removing dark algae streaks and moss safely.",
    customerNeeded:
      "Shaded roof slopes in Perrysburg had developed dark algae streaks and early moss patches.",
    crewDid:
      "Applied a calibrated zero-pressure roof soft wash across the shingles, neutralized organic growth at the root, and rinsed surrounding plants and gutters clean.",
    image: "/images/work/roof-soft-wash-after.webp",
    imageAlt: "Clean shingle roof after soft washing in Perrysburg, Ohio",
    featured: true,
    highlights: [
      "Manufacturer-recommended no-pressure roof cleaning method",
      "Preserves protective shingle granules and flashing",
      "Full plant and downspout protection included",
    ],
  },
  {
    slug: "house-wash-in-perrysburg-ohio",
    title: "House Wash in Perrysburg, OH",
    seoTitle: "House Wash in Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/residential-pressure-washing/house-washing",
    summary:
      "Complete low-pressure exterior house soft wash in Perrysburg restoring bright siding, soffits, and trim.",
    customerNeeded:
      "Green algae, cobwebs, and seasonal pollen had dulled the home's siding and white trim.",
    crewDid:
      "Pre-soaked surrounding landscaping, soft-washed every exterior elevation from foundation to gables, and completed a spot-free rinse.",
    image: "/images/all-american-house-washing-toledo.webp",
    imageAlt: "Freshly soft-washed residential home in Perrysburg, Ohio",
    highlights: [
      "Safe low-pressure cleaning for vinyl, brick, and painted trim",
      "Eliminates algae spores instead of just blasting surface dirt",
      "Zero water forced behind siding or window seals",
    ],
  },
  {
    slug: "exterior-painting-in-perrysburg-oh",
    title: "Exterior Painting in Perrysburg, OH",
    seoTitle: "Exterior Painting Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Exterior Painting",
    serviceHref: "/residential-pressure-washing/exterior-painting",
    summary:
      "Full prep-first exterior residential painting in Perrysburg backed by low-pressure soft wash cleaning.",
    customerNeeded:
      "Weathered exterior siding and trim needed thorough cleaning and a fresh, durable coat of exterior paint from one crew.",
    crewDid:
      "Soft-washed the exterior first to remove chalking and mildew, prepped and masked trim lines, and applied weather-resistant exterior coatings.",
    image: "/images/all-american-exterior-painting-toledo.webp",
    imageAlt: "Exterior residential painting project in Perrysburg, Ohio",
    highlights: [
      "Soft wash surface prep included before painting",
      "One local crew handles cleaning, prep, and painting",
      "Crisp trim lines and spotless job-site cleanup",
    ],
  },
  {
    slug: "wood-cleaning-in-lambertville-mi",
    title: "Wood Cleaning in Lambertville, MI",
    seoTitle: "Wood Cleaning Lambertville, MI",
    city: "Lambertville, MI",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Deck Cleaning",
    serviceHref: "/residential-pressure-washing/deck-cleaning",
    summary:
      "Gentle exterior wood cleaning and brightening in Lambertville, MI removing gray weathering and algae.",
    customerNeeded:
      "Backyard wood surfaces in Lambertville had turned gray and slippery from shade and Michigan moisture.",
    crewDid:
      "Used wood-safe soft wash detergents and low-pressure rinsing to lift algae and gray oxidation evenly without raising wood grain.",
    image: "/images/all-american-deck-cleaning-toledo.webp",
    imageAlt: "Exterior wood cleaning and brightening in Lambertville, Michigan",
    highlights: [
      "Zero splintering or wand-etching on softwood boards",
      "Brightens weathered cedar and pressure-treated lumber",
      "Prepares wood cleanly for optional penetrating stain",
    ],
  },
  {
    slug: "deck-staining-in-maumee-ohio",
    title: "Deck Staining in Maumee, OH",
    seoTitle: "Deck Staining in Maumee, OH",
    city: "Maumee, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Wood Staining",
    serviceHref: "/residential-pressure-washing/wood-staining",
    summary:
      "Professional deck washing and penetrating wood stain application in Maumee for lasting UV and moisture protection.",
    customerNeeded:
      "A residential Maumee deck needed deep prep cleaning and a rich protective stain coat.",
    crewDid:
      "Washed and brightened the deck boards, verified dry moisture levels, masked surrounding siding and railings, and applied an even penetrating wood stain.",
    image: "/images/work/deck-stained-after.webp",
    imageAlt: "Freshly stained wood deck in Maumee, Ohio",
    highlights: [
      "Penetrating oil-based stain resists peeling and flaking",
      "Clean masking around trim, railings, and landscaping",
      "Restores warm natural wood tone",
    ],
  },
  {
    slug: "cleaning-black-streaks-on-chimney-in-bowling-green-ohio",
    title: "Cleaning Black Streaks on Chimney in Bowling Green, OH",
    seoTitle: "Chimney Soft Wash Bowling Green",
    city: "Bowling Green, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/residential-pressure-washing/house-washing",
    summary:
      "Removed heavy black organic streaking from a brick and siding chimney chase in Bowling Green safely from low pressure.",
    customerNeeded:
      "Dark vertical algae and soot-like organic streaks had stained the chimney exterior high above the roofline.",
    crewDid:
      "Applied targeted low-pressure soft wash chemistry to dissolve the black organic streaks on the chimney masonry and siding without damaging flashing or mortar.",
    image: "/images/work/brick-wall-after-2.webp",
    imageAlt: "Clean brick masonry after removing black organic streaks in Bowling Green, Ohio",
    beforeImage: "/images/work/brick-wall-before-2.webp",
    afterImage: "/images/work/brick-wall-after-2.webp",
    highlights: [
      "Safely reaches high chimney chases without damaging flashing",
      "Dissolves deep-pore black algae streaks on brick and siding",
      "Surrounding roof shingles and landscaping rinsed clean",
    ],
  },
  {
    slug: "restoration-mold-removal-",
    title: "Exterior Restoration & Mold Removal",
    seoTitle: "Exterior Mold Removal & Wash",
    city: "Perrysburg & Toledo, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/residential-pressure-washing/house-washing",
    summary:
      "Deep exterior restoration eliminating heavy mold, mildew, and algae buildup from shaded residential surfaces.",
    customerNeeded:
      "Multi-year mold and dark organic growth had overtaken shaded siding, masonry, and trim around the property.",
    crewDid:
      "Applied calibrated biodegradable soft wash treatments with extended dwell time to neutralize mold spores at the root, followed by a gentle fresh-water rinse.",
    image: "/images/work/siding-house-wash-after.webp",
    imageAlt: "Exterior restoration and mold removal on residential siding in Northwest Ohio",
    highlights: [
      "Kills mold and mildew spores at the root so surfaces stay clean longer",
      "Zero high-pressure surface etching",
      "Full plant pre-soak and post-rinse protection",
    ],
  },
  {
    slug: "equipment-washing-in-toledo-ohio",
    title: "Heavy Equipment Washing in Toledo, OH",
    seoTitle: "Equipment Washing in Toledo, OH",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Truck & Fleet Washing",
    serviceHref: "/commercial-pressure-washing/truck-washing",
    summary:
      "On-site degreasing and washing for commercial machinery and heavy equipment in Toledo.",
    customerNeeded:
      "Commercial work equipment had accumulated grease, mud, and winter road salt requiring on-site cleaning.",
    crewDid:
      "Brought our mobile commercial wash rig directly to the Toledo yard, applied equipment-safe degreasers, and washed down frames, cabs, and hydraulic surfaces.",
    image: "/images/all-american-truck-before-after.webp",
    imageAlt: "Commercial equipment and truck washing in Toledo, Ohio",
    highlights: [
      "On-site mobile washing eliminates hauling equipment to a wash bay",
      "Removes corrosive salt, mud, and hydraulic grime",
      "Flexible scheduling around crew dispatch hours",
    ],
  },
  {
    slug: "car-wash-cleaning-in-toledo-ohio",
    title: "Commercial Car Wash Bay Cleaning in Toledo, OH",
    seoTitle: "Car Wash Bay Cleaning in Toledo",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Building Washing",
    serviceHref: "/commercial-pressure-washing/building-washing",
    summary:
      "Deep commercial wash-down of car wash bays, walls, and concrete aprons in Toledo.",
    customerNeeded:
      "Soap scum, mineral deposits, and road grime had dulled commercial car wash walls, lighting, and concrete bays.",
    crewDid:
      "Cleaned bay walls, overhead doors, and concrete approaches using commercial degreasers and rotary surface cleaners during low-traffic hours.",
    image: "/images/all-american-commercial-building-washing-toledo.webp",
    imageAlt: "Commercial car wash facility cleaning in Toledo, Ohio",
    highlights: [
      "Brightens wash bay walls, signage, and concrete entrances",
      "Scheduled off-hours to keep bays open for customers",
      "Commercial-grade detergent proportioning",
    ],
  },
  {
    slug: "driveway-washing-in-perrysburg-ohio",
    title: "Driveway Washing in Perrysburg, OH",
    seoTitle: "Driveway Wash in Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Driveway Washing",
    serviceHref: "/residential-pressure-washing/driveway-washing",
    summary:
      "Streak-free rotary concrete driveway washing in Perrysburg removing winter salt film and dark organic buildup.",
    customerNeeded:
      "A Perrysburg concrete driveway and front walkway had darkened from tree canopy shade and Ohio winter salt.",
    crewDid:
      "Pre-treated organic stains, ran commercial rotary surface cleaners for uniform brightness, and edged expansion joints cleanly.",
    image: "/images/all-american-driveway-washing-toledo.webp",
    imageAlt: "Clean concrete driveway after washing in Perrysburg, Ohio",
    highlights: [
      "Even, streak-free concrete cleaning with zero wand lines",
      "Lifts slippery moss and dark leaf tannin stains",
      "Ready for optional penetrating concrete sealing",
    ],
  },
  {
    slug: "house-washing-in-perrysburg-ohio",
    title: "House Washing in Perrysburg, OH",
    seoTitle: "House Soft Wash Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/residential-pressure-washing/house-washing",
    summary:
      "Full exterior house soft wash in Perrysburg lifting green algae from siding, gutters, and soffits.",
    customerNeeded:
      "Shaded siding and white soffits had accumulated green algae and spider webs across two stories.",
    crewDid:
      "Protected all foundation plantings with fresh water, applied low-pressure soft wash solution from the ground, and rinsed windows and trim spotless.",
    image: "/images/all-american-hero-estate.webp",
    imageAlt: "Freshly washed brick and siding residence in Perrysburg, Ohio",
    highlights: [
      "Ground-controlled soft wash reaches second-story gables safely",
      "Brightens soffits, fascia, and exterior gutter faces",
      "Plant-safe pre-soak and fresh-water post-rinse",
    ],
  },
  {
    slug: "drywall-repair-in-maumee-ohio",
    title: "Drywall Repair & Interior Prep in Maumee, OH",
    seoTitle: "Drywall Repair in Maumee, OH",
    city: "Maumee, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Handyman & Interior Painting",
    serviceHref: "/residential-pressure-washing/handyman-services",
    summary:
      "Clean drywall patching, feathering, and paint-ready wall restoration for a Maumee homeowner.",
    customerNeeded:
      "Damaged interior drywall needed seamless patching, sanding, and priming before fresh interior paint.",
    crewDid:
      "Masked floors and furnishings, patched and feathered the drywall seams smooth, primed the repaired area, and left the room clean and paint-ready.",
    image: "/images/all-american-interior-painting-toledo.webp",
    imageAlt: "Interior drywall repair and painting prep in Maumee, Ohio",
    highlights: [
      "Smooth feathered drywall patches ready for seamless paint",
      "Careful floor protection and dust cleanup",
      "Pairs directly with our interior painting service",
    ],
  },
  {
    slug: "house-washing-in-sylvania-ohio",
    title: "House Washing in Sylvania, OH",
    seoTitle: "House Washing in Sylvania, OH",
    city: "Sylvania, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing",
    serviceHref: "/residential-pressure-washing/house-washing",
    summary:
      "Plant-safe soft washing for a wooded-lot residence in Sylvania clearing heavy green siding algae.",
    customerNeeded:
      "Mature tree cover in Sylvania caused thick green algae and mildew growth on shaded siding elevations.",
    crewDid:
      "Pre-watered mature shrubs and flower beds, soft-washed all siding and trim at low pressure, and rinsed windows clean.",
    image: "/images/all-american-house-washing-toledo.webp",
    imageAlt: "Residential house soft washing in Sylvania, Ohio",
    highlights: [
      "Ideal for wooded Sylvania lots prone to rapid algae buildup",
      "Gentle low-pressure chemistry protects paint and vinyl",
      "Spot-free window and trim rinse included",
    ],
  },
  {
    slug: "gutter-cleaning-in-perrysburg-ohio",
    title: "Gutter Cleaning & Brightening in Perrysburg, OH",
    seoTitle: "Gutter Cleaning Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Gutter Cleaning",
    serviceHref: "/residential-pressure-washing/gutter-cleaning",
    summary:
      "Cleared packed leaves and flushed downspouts on a Perrysburg home to restore proper roof drainage.",
    customerNeeded:
      "Clogged gutters were overflowing during heavy rain and staining the white fascia boards.",
    crewDid:
      "Removed debris by hand, flushed every downspout to verify clear flow, and cleaned the exterior gutter faces so the roofline looked crisp.",
    image: "/images/all-american-gutter-cleaning-toledo.webp",
    imageAlt: "Residential gutter cleaning and downspout flushing in Perrysburg, Ohio",
    highlights: [
      "Hand-cleared gutters and verified downspout flow",
      "Prevents fascia rot and foundation water pooling",
      "Optional exterior tiger-stripe gutter brightening",
    ],
  },
  {
    slug: "commercial-building-wash-in-toledo-ohio",
    title: "Commercial Building & Steel Plant Wash in Toledo, OH",
    seoTitle: "Toledo Commercial Building Wash",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Building Washing",
    serviceHref: "/commercial-pressure-washing/building-washing",
    summary:
      "Commercial exterior soft washing in Toledo including industrial facilities with controlled water management.",
    customerNeeded:
      "Commercial and industrial building facades in Toledo needed thorough cleaning, including a steel facility with no floor drains.",
    crewDid:
      "Executed controlled-water soft washing and commercial exterior cleaning tailored to strict facility drainage and operational schedules.",
    image: "/images/all-american-commercial-building-washing-toledo.webp",
    imageAlt: "Commercial building washing in Toledo, Ohio by All American Soft Wash LLC",
    featured: true,
    highlights: [
      "Controlled water management for facilities without floor drains",
      "Ground-controlled multi-story soft wash reach",
      "Off-hours scheduling around facility operations",
    ],
  },
  {
    slug: "wood-staining-in-perrysburg-ohio",
    title: "Wood Staining in Perrysburg, OH",
    seoTitle: "Wood Staining in Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Wood Staining",
    serviceHref: "/residential-pressure-washing/wood-staining",
    summary:
      "Cleaned and stained outdoor wood structures in Perrysburg for lasting curb appeal and weather protection.",
    customerNeeded:
      "Faded outdoor timber needed gentle cleaning and a rich penetrating stain coat.",
    crewDid:
      "Cleaned and brightened the wood surface, masked adjacent trim and stone, and applied a uniform penetrating stain.",
    image: "/images/all-american-wood-staining-toledo.webp",
    imageAlt: "Outdoor wood staining project in Perrysburg, Ohio",
    highlights: [
      "Prep-first cleaning ensures deep stain penetration",
      "Even, drip-free finish on rails, posts, and decking",
      "Protects against UV graying and winter moisture",
    ],
  },
  {
    slug: "handyman-services-in-perrysburg-ohio",
    title: "Handyman Services in Perrysburg, OH",
    seoTitle: "Handyman Work in Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Handyman Services",
    serviceHref: "/residential-pressure-washing/handyman-services",
    summary:
      "Reliable exterior and interior repair punch-list work completed for a Perrysburg homeowner.",
    customerNeeded:
      "A homeowner needed trim repairs, caulking, and light carpentry handled alongside exterior maintenance.",
    crewDid:
      "Completed each repair cleanly with matching materials so the homeowner did not have to coordinate multiple contractors.",
    image: "/images/all-american-handyman-services-toledo.webp",
    imageAlt: "Residential handyman repairs in Perrysburg, Ohio",
    highlights: [
      "One trusted local crew for exterior care and light repairs",
      "Clean workmanship and transparent upfront pricing",
      "Ideal for pre-sale home prep and seasonal upkeep",
    ],
  },
  {
    slug: "truck-washing-in-perrysburg-ohio",
    title: "Commercial Truck Washing in Perrysburg, OH",
    seoTitle: "Truck Washing in Perrysburg, OH",
    city: "Perrysburg, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Truck Washing",
    serviceHref: "/commercial-pressure-washing/truck-washing",
    summary:
      "On-site commercial truck and trailer washing in Perrysburg removing road grime and winter brine.",
    customerNeeded:
      "Branded commercial trucks parked in Perrysburg needed regular on-site washes without driver downtime.",
    crewDid:
      "Washed cabs, trailers, wheels, and undercarriages on site using fleet-safe detergents that protect paint and company decals.",
    image: "/images/all-american-truck-trailer.webp",
    imageAlt: "Commercial truck washing rig and fleet service in Perrysburg, Ohio",
    highlights: [
      "On-site fleet washing right at your Perrysburg lot",
      "Safe for company wraps, decals, and polished aluminum",
      "Recurring weekly or monthly fleet wash schedules",
    ],
  },
  {
    slug: "commercial-building-wash-in-sylvania-ohio",
    title: "Commercial Building Wash in Sylvania, OH",
    seoTitle: "Sylvania Building Soft Wash",
    city: "Sylvania, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Building Washing",
    serviceHref: "/commercial-pressure-washing/building-washing",
    summary:
      "Low-pressure commercial facade and entryway soft washing for a Sylvania business property.",
    customerNeeded:
      "Algae streaks and weathering on exterior commercial siding and brickwork were detracting from the property's presentation.",
    crewDid:
      "Soft-washed the building elevations, rinsed signage and storefront windows clean, and worked cleanly around customer parking.",
    image: "/images/all-american-project-sylvania-storefront.webp",
    imageAlt: "Commercial building exterior washing in Sylvania, Ohio",
    highlights: [
      "Low-pressure soft wash safe for EIFS, brick, and signage",
      "Minimal disruption to tenants and visiting customers",
      "Restores clean, welcoming commercial curb appeal",
    ],
  },
  {
    slug: "wood-staining-a-pergola-in-sylvania-ohio",
    title: "Wood Staining a Pergola in Sylvania, OH",
    seoTitle: "Pergola Staining in Sylvania, OH",
    city: "Sylvania, OH",
    category: "wood",
    categoryLabel: "Wood & Painting",
    serviceLabel: "Wood Staining",
    serviceHref: "/residential-pressure-washing/wood-staining",
    summary:
      "Fresh penetrating stain coat applied to a backyard cedar pergola in Sylvania after gentle wood brightening.",
    customerNeeded:
      "A backyard cedar pergola had faded in direct sun and needed thorough prep and fresh protective stain.",
    crewDid:
      "Gently washed the weathered cedar, let it dry to optimal moisture levels, and applied an even penetrating stain across rafters, posts, and trim.",
    image: "/images/all-american-wood-staining-toledo.webp",
    imageAlt: "Cedar pergola wood staining in Sylvania, Ohio",
    highlights: [
      "Gentle brightening restores cedar tone before staining",
      "Even, drip-free application across overhead beams",
      "Shields outdoor wood against UV graying and moisture",
    ],
  },
  {
    slug: "roof-cleaning-in-perrysburg-ohio-1",
    title: "Shingle Roof Soft Wash in Perrysburg, OH (Project 2)",
    seoTitle: "Perrysburg Shingle Roof Wash #2",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Roof Cleaning",
    serviceHref: "/residential-pressure-washing/roof-cleaning",
    summary:
      "Treated architectural shingle roof in Perrysburg clearing black streaks and ridge-vent buildup safely.",
    customerNeeded:
      "North-facing roof planes had developed heavy black Gloeocapsa magma streaks across gray architectural shingles.",
    crewDid:
      "Applied a manufacturer-safe soft wash treatment across the roof slopes while saturating foundation plantings with fresh water.",
    image: "/images/work/roof-soft-wash-detail.webp",
    imageAlt: "Close-up shingle roof soft wash in Perrysburg, Ohio",
    highlights: [
      "Spotless gray shingles with zero pressure damage",
      "Eliminates algae eating shingle limestone filler",
      "Full landscape protection before, during, and after treatment",
    ],
  },
  {
    slug: "house-wash-and-window-cleaning-in-perrysburg-ohio",
    title: "House Wash & Window Cleaning in Perrysburg, OH",
    seoTitle: "Perrysburg House & Window Wash",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "House Washing & Window Cleaning",
    serviceHref: "/residential-pressure-washing/window-cleaning",
    summary:
      "Bundled low-pressure house soft wash and exterior window cleaning in Perrysburg for a spotless single-visit refresh.",
    customerNeeded:
      "A Perrysburg homeowner wanted both green siding algae removed and exterior glass left crystal clear in one appointment.",
    crewDid:
      "Soft-washed every siding elevation and finished with purified spot-free exterior window cleaning across all panes and frames.",
    image: "/images/all-american-window-cleaning-toledo.webp",
    imageAlt: "House soft washing and streak-free exterior window cleaning in Perrysburg, Ohio",
    highlights: [
      "Bundling house wash + windows saves setup time",
      "Streak-free exterior glass and clean window sills",
      "Plant-safe soft washing around all garden beds",
    ],
  },
  {
    slug: "property-management-concrete-cleaning-and-window-cleaning-in-perrysburg-ohio",
    title: "Property Management Concrete & Window Cleaning in Perrysburg, OH",
    seoTitle: "Perrysburg HOA Concrete & Glass",
    city: "Perrysburg, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Building & Concrete Cleaning",
    serviceHref: "/commercial-pressure-washing/building-washing",
    summary:
      "Scheduled concrete walkway cleaning and exterior window washing for a managed multi-unit property in Perrysburg.",
    customerNeeded:
      "A property manager needed clean entry sidewalks, common walkways, and bright exterior windows with minimal resident disruption.",
    crewDid:
      "Rotary-cleaned all common concrete walkways and washed exterior windows on a coordinated zone-by-zone schedule.",
    image: "/images/all-american-commercial-building-washing-toledo.webp",
    imageAlt: "Property management concrete and window cleaning in Perrysburg, Ohio",
    highlights: [
      "Coordinated scheduling for property managers and tenants",
      "Streak-free rotary concrete cleaning and bright windows",
      "Clear photo documentation upon completion",
    ],
  },
  {
    slug: "soft-washing-apartment-buildings-in-perrysburg-ohio",
    title: "Soft Washing Apartment Buildings in Perrysburg, OH",
    seoTitle: "Perrysburg Apartment Soft Wash",
    city: "Perrysburg, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Building Washing",
    serviceHref: "/commercial-pressure-washing/building-washing",
    summary:
      "Multi-story apartment building soft washing in Perrysburg lifting upper-story siding algae safely from the ground.",
    customerNeeded:
      "Multi-story apartment elevations in Perrysburg showed green algae on upper siding and soffits.",
    crewDid:
      "Used our commercial proportioning soft wash rig to clean upper-story siding and breezeways safely from the ground without disrupting resident parking.",
    image: "/images/all-american-commercial-building-washing-toledo.webp",
    imageAlt: "Multi-story apartment building soft washing in Perrysburg, Ohio",
    highlights: [
      "Ground-controlled soft washing reaches 2- and 3-story elevations",
      "Phased building schedule keeps resident parking open",
      "Boosts leasing curb appeal across every building",
    ],
  },
  {
    slug: "truck-washing-in-toledo-ohio-1",
    title: "Commercial Tanker & Fleet Washing in Toledo, OH",
    seoTitle: "Toledo Tanker & Fleet Washing",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Truck Washing",
    serviceHref: "/commercial-pressure-washing/truck-washing",
    summary:
      "Neutralized corrosive Ohio winter road salt, brine, and diesel film on commercial tanker trucks in Toledo.",
    customerNeeded:
      "Heavy winter road salt and highway grime were dulling painted surfaces and accelerating frame corrosion on commercial tankers.",
    crewDid:
      "Applied commercial fleet degreasers and salt-neutralizing wash solutions on site, lifting road film cleanly off painted tanks, chrome, and undercarriages.",
    image: "/images/all-american-truck-before-after.webp",
    imageAlt: "Before and after commercial tanker truck washing in Toledo, Ohio",
    featured: true,
    highlights: [
      "Removes corrosive winter road salt and highway brine",
      "On-site washing eliminates driver wash-bay downtime",
      "Safe for fleet decals, chrome, and polished aluminum",
    ],
  },
  {
    slug: "post-construction-clean-up-commercial-building-wash-",
    title: "Post-Construction Commercial Building Wash",
    seoTitle: "Post-Construction Building Wash",
    city: "Toledo & Perrysburg, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Building Washing",
    serviceHref: "/commercial-pressure-washing/building-washing",
    summary:
      "Final post-construction exterior wash removing masonry dust, mud splash, and job-site residue before handover.",
    customerNeeded:
      "A newly completed commercial building needed exterior masonry, glass, and walkways cleaned thoroughly ahead of owner walkthrough.",
    crewDid:
      "Soft-washed the new exterior facade, rinsed windows and frames free of construction dust, and rotary-cleaned entry concrete for grand-opening readiness.",
    image: "/images/all-american-commercial-building-washing-toledo.webp",
    imageAlt: "Post-construction commercial building wash in Northwest Ohio",
    highlights: [
      "Removes fine construction dust and mud splash safely",
      "Turnover-ready exterior walls, windows, and entry concrete",
      "Reliable scheduling to hit general contractor deadlines",
    ],
  },
  {
    slug: "roof-cleaning-in-perrysburg-ohio-2",
    title: "Roof Cleaning in Perrysburg, OH (Project 3)",
    seoTitle: "Perrysburg Moss & Roof Wash #3",
    city: "Perrysburg, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Roof Cleaning",
    serviceHref: "/residential-pressure-washing/roof-cleaning",
    summary:
      "Gentle no-pressure roof soft wash in Perrysburg restoring clean shingle color and clearing moss patches.",
    customerNeeded:
      "Shaded roof slopes in Perrysburg needed safe algae and lichen removal without voiding shingle warranties.",
    crewDid:
      "Pre-soaked surrounding landscaping, treated all affected roof slopes with calibrated soft wash solution, and rinsed gutters and downspouts clean.",
    image: "/images/work/roof-soft-wash-after.webp",
    imageAlt: "No-pressure roof cleaning in Perrysburg, Ohio",
    highlights: [
      "Zero high-pressure blasting on asphalt shingles",
      "Extends roof lifespan and restores curb appeal",
      "Plant-safe pre-soak and post-rinse protocol",
    ],
  },
  {
    slug: "roof-cleaning-in-sylvania-ohio",
    title: "Roof Cleaning in Sylvania, OH",
    seoTitle: "Roof Cleaning in Sylvania, OH",
    city: "Sylvania, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Roof Cleaning",
    serviceHref: "/residential-pressure-washing/roof-cleaning",
    summary:
      "Low-pressure roof soft washing in Sylvania clearing black algae streaks and heavy tree-canopy moss.",
    customerNeeded:
      "Heavy tree cover in Sylvania left dark algae streaks and moss growing along shaded shingle edges.",
    crewDid:
      "Applied a biodegradable no-pressure roof treatment to kill algae and moss at the root while protecting surrounding landscaping.",
    image: "/images/all-american-roof-before-after.webp",
    imageAlt: "Roof soft washing before and after in Sylvania, Ohio",
    highlights: [
      "Eliminates moss and black streaks caused by Sylvania tree shade",
      "Preserves shingle granules and flashing seals",
      "Clean gutters and protected flower beds",
    ],
  },
  {
    slug: "graffiti-removal-in-sylvania-ohio-",
    title: "Graffiti Removal in Sylvania, OH",
    seoTitle: "Graffiti Removal Sylvania, OH",
    city: "Sylvania, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Graffiti Removal",
    serviceHref: "/commercial-pressure-washing/graffiti-removal",
    summary:
      "Fast, surface-safe graffiti removal in Sylvania restoring brick and commercial walls without ghosting.",
    customerNeeded:
      "Spray-paint vandalism on a commercial exterior wall in Sylvania required rapid removal to protect the property's image.",
    crewDid:
      "Matched surface-safe paint removers to the underlying masonry, lifted the pigment cleanly without etching the wall, and rinsed the area spotless.",
    image: "/images/all-american-graffiti-removal-toledo.webp",
    imageAlt: "Commercial graffiti removal in Sylvania, Ohio",
    highlights: [
      "Rapid response helps deter repeat vandalism",
      "Surface-matched removers prevent masonry etching and shadowing",
      "Safe for brick, concrete, and painted commercial facades",
    ],
  },
  {
    slug: "truck-washing-in-toledo-ohio-2",
    title: "Commercial Semi & Trailer Washing in Toledo, OH",
    seoTitle: "Toledo Semi & Trailer Washing",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Truck Washing",
    serviceHref: "/commercial-pressure-washing/truck-washing",
    summary:
      "On-site commercial semi-truck and box-trailer washing in Toledo keeping regional logistics fleets road-ready.",
    customerNeeded:
      "Regional delivery tractors and trailers in Toledo needed highway grime and winter salt removed directly in the yard.",
    crewDid:
      "Deployed our mobile fleet rig on site, washed cabs, box sides, and rear roll-up doors cleanly, and left chrome and decals bright.",
    image: "/images/all-american-truck-before-after.webp",
    imageAlt: "Commercial semi and trailer washing in Toledo, Ohio",
    highlights: [
      "Mobile on-site washing saves fuel and driver hours",
      "Removes diesel soot, road film, and winter salt",
      "Flexible weekend and off-shift fleet scheduling",
    ],
  },
  {
    slug: "truck-washing-in-toledo-ohio-3",
    title: "Commercial Fleet Maintenance Wash in Toledo, OH",
    seoTitle: "Toledo Fleet Maintenance Wash",
    city: "Toledo, OH",
    category: "commercial",
    categoryLabel: "Commercial & Fleet",
    serviceLabel: "Commercial Truck Washing",
    serviceHref: "/commercial-pressure-washing/truck-washing",
    summary:
      "Recurring commercial fleet washing in Toledo keeping work trucks clean, professional, and protected from rust.",
    customerNeeded:
      "A Toledo commercial fleet operator wanted dependable recurring washes so every service vehicle represented the brand well.",
    crewDid:
      "Established a consistent on-site wash routine lifting road salt, mud, and exhaust film across the entire fleet.",
    image: "/images/all-american-project-toledo-truck.webp",
    imageAlt: "Commercial fleet maintenance washing in Toledo, Ohio",
    highlights: [
      "Consistent brand presentation across every fleet unit",
      "Helps prevent undercarriage and body salt corrosion",
      "Reliable recurring invoicing and scheduling",
    ],
  },
  {
    slug: "roof-cleaning-in-toledo-ohio-1",
    title: "Roof Cleaning in Toledo, OH (Project 2)",
    seoTitle: "Toledo Algae Roof Soft Wash #2",
    city: "Toledo, OH",
    category: "residential",
    categoryLabel: "Residential Washing",
    serviceLabel: "Roof Cleaning",
    serviceHref: "/residential-pressure-washing/roof-cleaning",
    summary:
      "No-pressure roof soft wash in Toledo removing dark algae streaking and restoring bright curb appeal.",
    customerNeeded:
      "Heavy black algae streaks on a Toledo shingle roof were making the home look older than it was.",
    crewDid:
      "Pre-watered surrounding landscaping, applied calibrated low-pressure roof soft wash chemistry, and rinsed trim and gutters spotless.",
    image: "/images/work/roof-soft-wash-detail.webp",
    imageAlt: "Roof soft washing detail in Toledo, Ohio",
    highlights: [
      "Zero high-pressure wands on shingles",
      "Kills Gloeocapsa magma algae at the root",
      "Completed safely in a single afternoon",
    ],
  },
];
