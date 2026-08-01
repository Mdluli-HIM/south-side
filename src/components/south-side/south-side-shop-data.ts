export const instagramUrl = "https://www.instagram.com/xibelani.traditional/";

export type ShopCategory =
  | "new"
  | "traditional"
  | "modern"
  | "bridal"
  | "accessories";

export type ProductCategory = Exclude<ShopCategory, "new">;

export type ShopProduct = {
  code: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: string;
  image: string;
  gallery: string[];
  isNew?: boolean;
};

export const categories = [
  { label: "New", value: "new" },
  { label: "Traditional", value: "traditional" },
  { label: "Modern", value: "modern" },
  { label: "Bridal", value: "bridal" },
  { label: "Accessories", value: "accessories" },
] as const;

export const shopProducts: ShopProduct[] = [
  {
    code: "XB-01",
    slug: "xb-01",
    name: "Classic Xibelani",
    category: "traditional",
    price: "R 2,800",
    image: "/images/shop/ss-01.png",
    gallery: [
      "/images/shop/ss-01.png",
      "/images/shop/ss-01.png",
      "/images/shop/ss-01.png",
    ],
    isNew: true,
  },
  {
    code: "XB-02",
    slug: "xb-02",
    name: "Nceka Waist Layer",
    category: "traditional",
    price: "R 1,200",
    image: "/images/shop/ss-02.png",
    gallery: [
      "/images/shop/ss-02.png",
      "/images/shop/ss-02.png",
      "/images/shop/ss-02.png",
    ],
    isNew: true,
  },
  {
    code: "XB-03",
    slug: "xb-03",
    name: "Mini-Xibelani",
    category: "modern",
    price: "R 2,400",
    image: "/images/shop/ss-03.png",
    gallery: [
      "/images/shop/ss-03.png",
      "/images/shop/ss-03.png",
      "/images/shop/ss-03.png",
    ],
    isNew: true,
  },
  {
    code: "XB-04",
    slug: "xb-04",
    name: "Disco Mini Set",
    category: "modern",
    price: "R 2,600",
    image: "/images/shop/ss-04.png",
    gallery: [
      "/images/shop/ss-04.png",
      "/images/shop/ss-04.png",
      "/images/shop/ss-04.png",
    ],
    isNew: true,
  },
  {
    code: "XB-05",
    slug: "xb-05",
    name: "Bridal Couture Set",
    category: "bridal",
    price: "R 8,500",
    image: "/images/shop/ss-05.png",
    gallery: [
      "/images/shop/ss-05.png",
      "/images/shop/ss-05.png",
      "/images/shop/ss-05.png",
    ],
    isNew: true,
  },
  {
    code: "XB-06",
    slug: "xb-06",
    name: "Beaded Corset",
    category: "bridal",
    price: "R 3,200",
    image: "/images/shop/ss-06.png",
    gallery: [
      "/images/shop/ss-06.png",
      "/images/shop/ss-06.png",
      "/images/shop/ss-06.png",
    ],
    isNew: true,
  },
  {
    code: "XB-07",
    slug: "xb-07",
    name: "Fuchsia Celebration",
    category: "traditional",
    price: "R 3,100",
    image: "/images/shop/ss-07.png",
    gallery: [
      "/images/shop/ss-07.png",
      "/images/shop/ss-07.png",
      "/images/shop/ss-07.png",
    ],
  },
  {
    code: "XB-08",
    slug: "xb-08",
    name: "Harvest Yellow Set",
    category: "traditional",
    price: "R 2,900",
    image: "/images/shop/ss-08.png",
    gallery: [
      "/images/shop/ss-08.png",
      "/images/shop/ss-08.png",
      "/images/shop/ss-08.png",
    ],
  },
  {
    code: "XB-09",
    slug: "xb-09",
    name: "Ancestral Blue Set",
    category: "traditional",
    price: "R 3,000",
    image: "/images/shop/ss-09.png",
    gallery: [
      "/images/shop/ss-09.png",
      "/images/shop/ss-09.png",
      "/images/shop/ss-09.png",
    ],
  },
  {
    code: "XB-10",
    slug: "xb-10",
    name: "Royal Purple Set",
    category: "bridal",
    price: "R 3,400",
    image: "/images/shop/ss-10.png",
    gallery: [
      "/images/shop/ss-10.png",
      "/images/shop/ss-10.png",
      "/images/shop/ss-10.png",
    ],
  },
  {
    code: "XB-11",
    slug: "xb-11",
    name: "Clan Green Set",
    category: "traditional",
    price: "R 2,850",
    image: "/images/shop/ss-11.png",
    gallery: [
      "/images/shop/ss-11.png",
      "/images/shop/ss-11.png",
      "/images/shop/ss-11.png",
    ],
  },
  {
    code: "XB-12",
    slug: "xb-12",
    name: "Salempur Volume Skirt",
    category: "traditional",
    price: "R 2,700",
    image: "/images/shop/ss-12.png",
    gallery: [
      "/images/shop/ss-12.png",
      "/images/shop/ss-12.png",
      "/images/shop/ss-12.png",
    ],
  },
  {
    code: "XB-13",
    slug: "xb-13",
    name: "Wool Gathered Skirt",
    category: "traditional",
    price: "R 3,200",
    image: "/images/shop/ss-13.png",
    gallery: [
      "/images/shop/ss-13.png",
      "/images/shop/ss-13.png",
      "/images/shop/ss-13.png",
    ],
  },
  {
    code: "XB-14",
    slug: "xb-14",
    name: "Tiered Traditional",
    category: "traditional",
    price: "R 3,500",
    image: "/images/shop/ss-14.png",
    gallery: [
      "/images/shop/ss-14.png",
      "/images/shop/ss-14.png",
      "/images/shop/ss-14.png",
    ],
  },
  {
    code: "XB-15",
    slug: "xb-15",
    name: "Wedding Ensemble",
    category: "bridal",
    price: "R 9,800",
    image: "/images/shop/ss-15.png",
    gallery: [
      "/images/shop/ss-15.png",
      "/images/shop/ss-15.png",
      "/images/shop/ss-15.png",
    ],
  },
  {
    code: "XB-16",
    slug: "xb-16",
    name: "Heritage Celebration",
    category: "traditional",
    price: "R 3,600",
    image: "/images/shop/ss-16.png",
    gallery: [
      "/images/shop/ss-16.png",
      "/images/shop/ss-16.png",
      "/images/shop/ss-16.png",
    ],
  },
  {
    code: "XB-17",
    slug: "xb-17",
    name: "Rites of Passage Set",
    category: "traditional",
    price: "R 4,200",
    image: "/images/shop/ss-17.png",
    gallery: [
      "/images/shop/ss-17.png",
      "/images/shop/ss-17.png",
      "/images/shop/ss-17.png",
    ],
  },
  {
    code: "XB-18",
    slug: "xb-18",
    name: "Dance Bead Set",
    category: "accessories",
    price: "R 850",
    image: "/images/shop/ss-18.png",
    gallery: [
      "/images/shop/ss-18.png",
      "/images/shop/ss-18.png",
      "/images/shop/ss-18.png",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return shopProducts.find((product) => product.slug === slug);
}
