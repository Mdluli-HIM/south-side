export type StudioArchiveItem = {
  id: string;
  slug: string;
  title: string;
  type: string;
  year: string;
  location: string;
  image: string;
  intro: string;
  story: string;
  services: string[];
  materials: string[];
};

export const studioArchiveItems: StudioArchiveItem[] = [
  {
    id: "01",
    slug: "rhythm",
    title: "Rhythm",
    type: "Dance Study",
    year: "2026",
    location: "Limpopo, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-01.png",
    intro:
      "Xibelani translates to hitting to the rhythm — the skirt and the dance are one language.",
    story:
      "This archive entry explores how Xibelani builds presence through motion. The voluminous skirt amplifies every hip movement, turning the body into a living instrument of Tsonga celebration.",
    services: [
      "Dance Direction",
      "Movement Research",
      "Performance Styling",
      "Cultural Documentation",
      "Heritage Archiving",
      "Visual Storytelling",
    ],
    materials: [
      "Salempur fabric",
      "Wool gathered layers",
      "Tight waist construction",
      "Voluminous tiered base",
    ],
  },
  {
    id: "02",
    slug: "volume",
    title: "Volume",
    type: "Garment Structure",
    year: "2026",
    location: "Mpumalanga, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-02.png",
    intro:
      "The skirt is gathered tightly at the waist to create a full, voluminous shape that moves with the dancer.",
    story:
      "Volume is not decoration — it is engineering. Xibelani uses restraint at the waist and explosion at the hem, designed specifically to accentuate and amplify rapid, rhythmic hip movement.",
    services: [
      "Pattern Development",
      "Gathering Techniques",
      "Fit Study",
      "Tier Construction",
      "Waist Layer Design",
      "Production Notes",
    ],
    materials: [
      "Salempur textile",
      "Wool blend",
      "Nceka waist layer",
      "Highly gathered base",
    ],
  },
  {
    id: "03",
    slug: "color",
    title: "Color",
    type: "Cultural Meaning",
    year: "2026",
    location: "Limpopo, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-03.png",
    intro:
      "Tsonga traditional attire is famously vibrant, and each color chosen for a xibelani set carries deep cultural meaning.",
    story:
      "Bright pink symbolises ultimate joy and femininity. Yellow represents wealth and harvest. Blue signifies peace and ancestral connection. Purple is royalty. Green is fertility and new beginnings for the clan.",
    services: [
      "Color Research",
      "Cultural Consultation",
      "Palette Direction",
      "Ceremony Styling",
      "Heritage Documentation",
      "Custom Color Matching",
    ],
    materials: [
      "Bright fuchsia pink",
      "Harvest yellow",
      "Ancestral turquoise",
      "Royal purple",
      "Clan green",
    ],
  },
  {
    id: "04",
    slug: "motion",
    title: "Motion",
    type: "Body Study",
    year: "2026",
    location: "Mpumalanga, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-04.png",
    intro:
      "The garment is designed for dynamic hip-shaking dance — stillness is never the goal.",
    story:
      "Xibelani pieces are built for movement. The design language is not built for standing still; it is built for weddings, heritage celebrations, and rites of passage where the dancer hits every beat.",
    services: [
      "Movement Direction",
      "Dance Fit Testing",
      "Performance Research",
      "Ceremony Styling",
      "Cultural Production",
      "Heritage Events",
    ],
    materials: [
      "Lightweight salempur",
      "Flexible waistband",
      "Tiered movement layers",
      "Rhythm-responsive volume",
    ],
  },
  {
    id: "05",
    slug: "limpopo",
    title: "Limpopo",
    type: "Homeland Study",
    year: "2026",
    location: "Limpopo, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-05.png",
    intro:
      "Limpopo is not used as scenery. It is the ancestral home where xibelani was born.",
    story:
      "The province influences everything: the warmth of community gatherings, the rhythm of traditional ceremonies, the vibrant colours of Tsonga women, and the deep connection to land and lineage that every garment carries.",
    services: [
      "Location Direction",
      "Heritage Campaign",
      "Community Reference",
      "Cultural Photography",
      "Brand Positioning",
      "Archive Writing",
    ],
    materials: [
      "Regional salempur",
      "Local wool sourcing",
      "Community beadwork",
      "Homeland colour palette",
    ],
  },
  {
    id: "06",
    slug: "nceka",
    title: "Nceka",
    type: "Layer Study",
    year: "2026",
    location: "Limpopo, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-06.png",
    intro:
      "The nceka is the short top waist layer that wraps tightly over the longer, highly gathered base layer.",
    story:
      "Traditional xibelani consists of two layers working in harmony. The nceka holds the waist while the base layer creates volume — together they form the classic knee-length, tiered structure.",
    services: [
      "Layer Construction",
      "Waist Wrap Design",
      "Traditional Patterning",
      "Heritage Techniques",
      "Custom Fitting",
      "Ceremony Preparation",
    ],
    materials: [
      "Tight waist wrap",
      "Short top layer",
      "Gathered base skirt",
      "Tiered knee-length structure",
    ],
  },
  {
    id: "07",
    slug: "heritage",
    title: "Heritage",
    type: "Memory System",
    year: "2026",
    location: "Mpumalanga, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-07.png",
    intro:
      "Heritage is the system behind every skirt — the ceremonies, dances, and stories collected before the garment exists.",
    story:
      "Xibelani stores references like living memory: wedding celebrations, rites of passage, ancestral dances, and the vibrant spirit of Tsonga women. The archive becomes the silent engine of every collection.",
    services: [
      "Heritage Direction",
      "Cultural Research",
      "Visual Journal",
      "Community Storytelling",
      "Collection Mapping",
      "Ceremony Documentation",
    ],
    materials: [
      "Ceremonial fabric",
      "Found beadwork patterns",
      "Traditional weaving",
      "Vibrant colour notation",
    ],
  },
  {
    id: "08",
    slug: "bridal",
    title: "Bridal",
    type: "Couture Study",
    year: "2026",
    location: "Limpopo, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-08.png",
    intro:
      "Contemporary bridal xibelani features complex beadwork, customized corsets, and luxury fabric combinations.",
    story:
      "The bridal study merges tradition with couture. Complex beadwork, matching corsets, and a combination of standard fabric and wool create a sleeker silhouette for luxury weddings while honouring Tsonga heritage.",
    services: [
      "Bridal Direction",
      "Beadwork Design",
      "Corset Customization",
      "Luxury Wedding Styling",
      "Ceremony Coordination",
      "Heritage Consultation",
    ],
    materials: [
      "Complex beadwork",
      "Customized corset",
      "Standard and wool blend",
      "Luxury wedding finish",
    ],
  },
  {
    id: "09",
    slug: "dance",
    title: "Dance",
    type: "Performance Study",
    year: "2026",
    location: "Mpumalanga, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-09.png",
    intro:
      "The indigenous dance of Tsonga women is inseparable from the xibelani skirt.",
    story:
      "Xibelani keeps the human figure in constant motion. The styling is not about standing still — it is about stance, rhythm, celebration, and how clothing creates identity through the dynamic hip-shaking dance style.",
    services: [
      "Dance Direction",
      "Performance Styling",
      "Ceremony Production",
      "Cultural Events",
      "Heritage Photography",
      "Community Engagement",
    ],
    materials: [
      "Performance-weight fabric",
      "Movement-optimized tiers",
      "Secure waist construction",
      "Vibrant dance colours",
    ],
  },
  {
    id: "10",
    slug: "fabric",
    title: "Fabric",
    type: "Material Study",
    year: "2026",
    location: "Limpopo, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-10.png",
    intro:
      "Made from fabric like salempur or wool, gathered tightly at the waist to create full, voluminous shape.",
    story:
      "The fabric must hold volume before it holds beauty. Xibelani prioritises salempur and wool — materials with structure, weight, and the everyday strength needed for hours of rhythmic dancing.",
    services: [
      "Fabric Sourcing",
      "Material Testing",
      "Salempur Research",
      "Wool Blending",
      "Production Notes",
      "Quality Assurance",
    ],
    materials: ["Salempur", "Wool blend", "Gathered cotton", "Matte finish"],
  },
  {
    id: "11",
    slug: "modern",
    title: "Modern",
    type: "Contemporary Study",
    year: "2026",
    location: "Mpumalanga, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-11.png",
    intro:
      "Modern mini-xibelani, made famous by artists like Sho Madjozi, ends mid-thigh for high-energy disco and pop dances.",
    story:
      "The modern study reimagines tradition for a new generation. Significantly shorter skirts allow for fast, high-energy Tsonga disco and pop dances while keeping the voluminous spirit and rhythmic identity alive.",
    services: [
      "Contemporary Design",
      "Pop Culture Styling",
      "Modern Dance Direction",
      "Youth Heritage Programs",
      "Artist Collaborations",
      "Cultural Innovation",
    ],
    materials: [
      "Lightweight salempur",
      "Mid-thigh length",
      "High-energy cut",
      "Contemporary colourways",
    ],
  },
  {
    id: "12",
    slug: "ceremony",
    title: "Ceremony",
    type: "Occasion Study",
    year: "2026",
    location: "Limpopo, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-12.png",
    intro:
      "Worn during weddings, heritage celebrations, and rites of passage — every occasion has its xibelani.",
    story:
      "This study focuses on occasion and meaning. The xibelani must read as celebration from far away and carry ancestral intention up close — whether at a wedding, a heritage day, or a young woman's rite of passage.",
    services: [
      "Ceremony Direction",
      "Wedding Styling",
      "Heritage Event Planning",
      "Rites of Passage Consultation",
      "Community Celebrations",
      "Cultural Production",
    ],
    materials: [
      "Ceremonial salempur",
      "Wedding beadwork",
      "Heritage colour sets",
      "Rite of passage styling",
    ],
  },
];

export function getStudioArchiveItem(slug: string) {
  return studioArchiveItems.find((item) => item.slug === slug);
}

export function getStudioArchiveIndex(slug: string) {
  return studioArchiveItems.findIndex((item) => item.slug === slug);
}

export function getNextStudioArchiveItem(slug: string) {
  const index = getStudioArchiveIndex(slug);

  if (index === -1) return studioArchiveItems[0];

  return studioArchiveItems[(index + 1) % studioArchiveItems.length];
}

export function getPreviousStudioArchiveItem(slug: string) {
  const index = getStudioArchiveIndex(slug);

  if (index === -1) return studioArchiveItems[0];

  return studioArchiveItems[
    (index - 1 + studioArchiveItems.length) % studioArchiveItems.length
  ];
}
