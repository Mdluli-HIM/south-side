export const archiveProducts = [
  {
    name: "Classic Xibelani",
    code: "XB-01",
    price: "R 2,800",
    fit: "Knee-length tiered",
    material: "Salempur gathered",
    image: "/images/products/concrete-sweatpant/concrete-sweatpant-front.png",
    hiddenImage:
      "/images/products/concrete-sweatpant/concrete-sweatpant-back.png",
  },
  {
    name: "Fuchsia Celebration",
    code: "XB-07",
    price: "R 3,100",
    fit: "Full volume",
    material: "Bright pink salempur",
    image: "/images/products/dove-hoodie/dove-hoodie-back.png",
    hiddenImage: "/images/products/dove-hoodie/dove-hoodie-hidden.png",
  },
  {
    name: "Mini-Xibelani",
    code: "XB-03",
    price: "R 2,400",
    fit: "Mid-thigh modern",
    material: "Lightweight wool",
    image: "/images/products/cape-utility-tee/cape-utility-tee-front.png",
    hiddenImage: "/images/products/cape-utility-tee/cape-utility-tee-back.png",
  },
  {
    name: "Bridal Couture Set",
    code: "XB-05",
    price: "R 8,500",
    fit: "Custom couture",
    material: "Beadwork and wool",
    image: "/images/products/sock-set/sock-set-white.png",
    hiddenImage: "/images/products/sock-set/sock-set-black.png",
  },
] as const;

export const archiveCollectionLook = {
  main: "/images/sections/collection/collection-look-01.png",
  hidden: "/images/sections/collection/collection-look-02.png",
};

export const archiveColorMeanings = [
  {
    color: "Bright Pink & Fuchsia",
    meaning:
      "Symbolises ultimate joy, femininity, and the high-energy spirit of celebration.",
  },
  {
    color: "Yellow",
    meaning:
      "Represents wealth, a fruitful harvest, and the warmth of the sun shining on the community.",
  },
  {
    color: "Blue & Turquoise",
    meaning:
      "Signifies peace, loyalty, and a deep, continuous connection to ancestral roots.",
  },
  {
    color: "Purple",
    meaning:
      "Associated with royalty, high social standing, and respect during major milestones like weddings.",
  },
  {
    color: "Green",
    meaning:
      "Represents the fertility of the land, growth, and new beginnings for the family clan.",
  },
] as const;

export const archiveStyles = [
  {
    title: "Traditional / Classic",
    description:
      "Knee-length, tiered structure with a short nceka waist layer over a highly gathered base.",
  },
  {
    title: "Modern Mini-Xibelani",
    description:
      "Mid-thigh length for fast, high-energy Tsonga disco and pop dances.",
  },
  {
    title: "Contemporary Bridal / Couture",
    description:
      "Complex beadwork, customized corsets, and luxury fabric for wedding ceremonies.",
  },
] as const;
