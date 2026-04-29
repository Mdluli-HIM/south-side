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
    slug: "silhouette",
    title: "Silhouette",
    type: "Shape Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-01.png",
    intro:
      "A study of the body under volume. The garment is reduced until the outline becomes the message.",
    story:
      "This direction looks at how South Side builds presence without decoration. The body disappears slightly, and the silhouette becomes architectural — quiet, heavy, and controlled.",
    services: [
      "Creative Direction",
      "Silhouette Research",
      "Fit Study",
      "Look Development",
      "Art Direction",
      "Visual Archiving",
    ],
    materials: [
      "Heavy cotton fleece",
      "Washed surface texture",
      "Oversized proportion",
      "Muted black and grey palette",
    ],
  },
  {
    id: "02",
    slug: "uniform",
    title: "Uniform",
    type: "Garment Logic",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-02.png",
    intro:
      "Uniform is treated as a blank language. Less styling, more posture.",
    story:
      "The uniform study explores repetition, anonymity, and the power of wearing something that does not ask for attention. South Side uses restraint as a design tool.",
    services: [
      "Brand Direction",
      "Garment Styling",
      "Uniform Research",
      "Campaign Thinking",
      "Visual System",
      "Presentation Design",
    ],
    materials: [
      "Cotton fleece",
      "Flat drawcord",
      "Soft rib finish",
      "Stone-washed surface",
    ],
  },
  {
    id: "03",
    slug: "texture",
    title: "Texture",
    type: "Material Memory",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-03.png",
    intro:
      "Texture is where the garment starts to hold memory — surface, damage, weight, and shadow.",
    story:
      "This archive entry focuses on touch. The goal is to make fabric feel lived-in before it becomes loud. The surface must carry age without feeling vintage.",
    services: [
      "Material Direction",
      "Texture Mapping",
      "Photography",
      "Art Direction",
      "Fabric Research",
      "Collection Notes",
    ],
    materials: [
      "Brushed cotton",
      "Aged surface treatment",
      "Soft contrast",
      "Natural fade marks",
    ],
  },
  {
    id: "04",
    slug: "motion",
    title: "Motion",
    type: "Body Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-04.png",
    intro: "The garment is tested through stillness first, then movement.",
    story:
      "South Side pieces are designed to move slowly. The design language is not built for performance; it is built for presence when walking, standing, waiting, or disappearing into the street.",
    services: [
      "Movement Direction",
      "Fit Testing",
      "Body Research",
      "Editorial Styling",
      "Lookbook System",
      "Creative Production",
    ],
    materials: [
      "Relaxed cut",
      "Soft structure",
      "Wide leg balance",
      "Dropped shoulder",
    ],
  },
  {
    id: "05",
    slug: "cape-town",
    title: "Cape Town",
    type: "Location Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-05.png",
    intro:
      "Cape Town is not used as scenery. It is used as pressure, texture, and contrast.",
    story:
      "The city influences the palette: concrete, mountain shadow, taxi movement, coastal air, winter streets, and township memory. The clothing stays quiet but carries that geography.",
    services: [
      "Location Direction",
      "Campaign Design",
      "Street Reference",
      "Photography",
      "Brand Positioning",
      "Archive Writing",
    ],
    materials: [
      "Concrete grey",
      "Dust olive",
      "Washed black",
      "Warm sand contrast",
    ],
  },
  {
    id: "06",
    slug: "object",
    title: "Object",
    type: "Product Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-06.png",
    intro:
      "Every garment is treated like an object before it is treated like clothing.",
    story:
      "This study removes lifestyle noise. The piece is placed in isolation so the viewer can read shape, weight, proportion, and construction first.",
    services: [
      "Product Direction",
      "Object Photography",
      "Packaging Thinking",
      "Archive System",
      "Visual Design",
      "Collection Layout",
    ],
    materials: [
      "Matte textile surface",
      "Soft shadow",
      "Minimal seam logic",
      "Object-first presentation",
    ],
  },
  {
    id: "07",
    slug: "archive",
    title: "Archive",
    type: "Memory System",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-07.png",
    intro:
      "Archive is the system behind the brand — the things collected before the garment exists.",
    story:
      "South Side stores references like evidence: shapes, marks, walls, uniforms, boots, schoolwear, workwear, and silhouettes. The archive becomes the silent engine of the collection.",
    services: [
      "Archive Direction",
      "Reference Research",
      "Visual Journal",
      "Brand Writing",
      "Collection Mapping",
      "Mood System",
    ],
    materials: [
      "Scanned texture",
      "Found imagery",
      "Paper grain",
      "Black and olive notation",
    ],
  },
  {
    id: "08",
    slug: "fitting",
    title: "Fitting",
    type: "Proportion Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-08.png",
    intro: "Fit is treated as attitude. The garment should change the posture.",
    story:
      "The fitting process is not only technical. It is emotional. A hoodie can make the body feel hidden, protected, or heavier. South Side designs around that shift.",
    services: [
      "Fit Direction",
      "Garment Testing",
      "Pattern Feedback",
      "Styling",
      "Model Study",
      "Product Notes",
    ],
    materials: [
      "Oversized crop",
      "Wide shoulder",
      "Heavy ribbing",
      "Body-obscuring volume",
    ],
  },
  {
    id: "09",
    slug: "body",
    title: "Body",
    type: "Human Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-09.png",
    intro: "The body is present, but never over-explained.",
    story:
      "South Side keeps the human figure quiet. The styling is not about personality first. It is about stance, shadow, distance, and how clothing creates identity without revealing too much.",
    services: [
      "Body Direction",
      "Pose Study",
      "Editorial System",
      "Photography",
      "Creative Direction",
      "Visual Restraint",
    ],
    materials: [
      "Neutral styling",
      "Low contrast layers",
      "Soft shadow",
      "Quiet human presence",
    ],
  },
  {
    id: "10",
    slug: "material",
    title: "Material",
    type: "Fabric Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-10.png",
    intro: "Material is selected for weight, not decoration.",
    story:
      "The fabric must feel reliable before it feels beautiful. South Side prioritises quiet materials with structure, age, and everyday strength.",
    services: [
      "Fabric Direction",
      "Material Testing",
      "Surface Study",
      "Production Notes",
      "Garment Research",
      "Collection Editing",
    ],
    materials: ["Heavy fleece", "Washed cotton", "Dense rib", "Matte finish"],
  },
  {
    id: "11",
    slug: "shadow",
    title: "Shadow",
    type: "Light Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-11.png",
    intro: "Shadow is used to remove noise and make the garment feel heavier.",
    story:
      "The visual language leans into darkness, not for drama, but for control. Shadow allows the garment to sit between product, uniform, and symbol.",
    services: [
      "Lighting Direction",
      "Mood Design",
      "Photography",
      "Art Direction",
      "Campaign System",
      "Visual Treatment",
    ],
    materials: [
      "Low light surface",
      "Muted contrast",
      "Deep black",
      "Soft edge shadow",
    ],
  },
  {
    id: "12",
    slug: "shape",
    title: "Shape",
    type: "Construction Study",
    year: "2026",
    location: "Cape Town, ZA",
    image: "/images/sections/studio/gallery/studio-gallery-12.png",
    intro: "Shape is the first graphic. The garment must read from far away.",
    story:
      "This study focuses on outline and negative space. The shape should remain recognisable even when the detail disappears.",
    services: [
      "Construction Direction",
      "Shape Development",
      "Garment Study",
      "Product Design",
      "Lookbook Direction",
      "Archive Layout",
    ],
    materials: [
      "Structured hood",
      "Box body",
      "Dropped sleeve",
      "Reduced detail",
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
