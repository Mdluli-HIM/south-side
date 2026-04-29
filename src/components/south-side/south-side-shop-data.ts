export const instagramUrl = "https://www.instagram.com/southside.studio/";

export type ShopCategory =
  | "new"
  | "outerwear"
  | "tops"
  | "bottoms"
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
  { label: "Outerwear", value: "outerwear" },
  { label: "Tops", value: "tops" },
  { label: "Bottoms", value: "bottoms" },
  { label: "Accessories", value: "accessories" },
] as const;

export const shopProducts: ShopProduct[] = [
  {
    code: "SS-01",
    slug: "ss-01",
    name: "Dove Hoodie",
    category: "tops",
    price: "R 1,500",
    image: "/images/shop/ss-01.png",
    gallery: [
      "/images/shop/ss-01.png",
      "/images/shop/ss-01.png",
      "/images/shop/ss-01.png",
    ],
    isNew: true,
  },
  {
    code: "SS-02",
    slug: "ss-02",
    name: "Cape Utility Tee",
    category: "tops",
    price: "R 650",
    image: "/images/shop/ss-02.png",
    gallery: [
      "/images/shop/ss-02.png",
      "/images/shop/ss-02.png",
      "/images/shop/ss-02.png",
    ],
    isNew: true,
  },
  {
    code: "SS-03",
    slug: "ss-03",
    name: "Puffer Jacket",
    category: "outerwear",
    price: "R 1,850",
    image: "/images/shop/ss-03.png",
    gallery: [
      "/images/shop/ss-03.png",
      "/images/shop/ss-03.png",
      "/images/shop/ss-03.png",
    ],
    isNew: true,
  },
  {
    code: "SS-04",
    slug: "ss-04",
    name: "Cropped Bomber",
    category: "outerwear",
    price: "R 1,500",
    image: "/images/shop/ss-04.png",
    gallery: [
      "/images/shop/ss-04.png",
      "/images/shop/ss-04.png",
      "/images/shop/ss-04.png",
    ],
    isNew: true,
  },
  {
    code: "SS-05",
    slug: "ss-05",
    name: "Utility Jacket",
    category: "outerwear",
    price: "R 1,650",
    image: "/images/shop/ss-05.png",
    gallery: [
      "/images/shop/ss-05.png",
      "/images/shop/ss-05.png",
      "/images/shop/ss-05.png",
    ],
    isNew: true,
  },
  {
    code: "SS-06",
    slug: "ss-06",
    name: "Shield Glasses",
    category: "accessories",
    price: "R 420",
    image: "/images/shop/ss-06.png",
    gallery: [
      "/images/shop/ss-06.png",
      "/images/shop/ss-06.png",
      "/images/shop/ss-06.png",
    ],
    isNew: true,
  },
  {
    code: "SS-07",
    slug: "ss-07",
    name: "Daily Pack",
    category: "accessories",
    price: "R 750",
    image: "/images/shop/ss-07.png",
    gallery: [
      "/images/shop/ss-07.png",
      "/images/shop/ss-07.png",
      "/images/shop/ss-07.png",
    ],
  },
  {
    code: "SS-08",
    slug: "ss-08",
    name: "Dove Hoodie Back",
    category: "tops",
    price: "R 1,500",
    image: "/images/shop/ss-08.png",
    gallery: [
      "/images/shop/ss-08.png",
      "/images/shop/ss-08.png",
      "/images/shop/ss-08.png",
    ],
  },
  {
    code: "SS-09",
    slug: "ss-09",
    name: "Concrete Sweatpant",
    category: "bottoms",
    price: "R 1,100",
    image: "/images/shop/ss-09.png",
    gallery: [
      "/images/shop/ss-09.png",
      "/images/shop/ss-09.png",
      "/images/shop/ss-09.png",
    ],
  },
  {
    code: "SS-10",
    slug: "ss-10",
    name: "Foam Slide",
    category: "accessories",
    price: "R 650",
    image: "/images/shop/ss-10.png",
    gallery: [
      "/images/shop/ss-10.png",
      "/images/shop/ss-10.png",
      "/images/shop/ss-10.png",
    ],
  },
  {
    code: "SS-11",
    slug: "ss-11",
    name: "Field Parka",
    category: "outerwear",
    price: "R 1,950",
    image: "/images/shop/ss-11.png",
    gallery: [
      "/images/shop/ss-11.png",
      "/images/shop/ss-11.png",
      "/images/shop/ss-11.png",
    ],
  },
  {
    code: "SS-12",
    slug: "ss-12",
    name: "Studio Tote",
    category: "accessories",
    price: "R 550",
    image: "/images/shop/ss-12.png",
    gallery: [
      "/images/shop/ss-12.png",
      "/images/shop/ss-12.png",
      "/images/shop/ss-12.png",
    ],
  },
  {
    code: "SS-13",
    slug: "ss-13",
    name: "Washed Tee",
    category: "tops",
    price: "R 650",
    image: "/images/shop/ss-13.png",
    gallery: [
      "/images/shop/ss-13.png",
      "/images/shop/ss-13.png",
      "/images/shop/ss-13.png",
    ],
  },
  {
    code: "SS-14",
    slug: "ss-14",
    name: "Stone Crew",
    category: "tops",
    price: "R 950",
    image: "/images/shop/ss-14.png",
    gallery: [
      "/images/shop/ss-14.png",
      "/images/shop/ss-14.png",
      "/images/shop/ss-14.png",
    ],
  },
  {
    code: "SS-15",
    slug: "ss-15",
    name: "Zip Hoodie",
    category: "tops",
    price: "R 1,300",
    image: "/images/shop/ss-15.png",
    gallery: [
      "/images/shop/ss-15.png",
      "/images/shop/ss-15.png",
      "/images/shop/ss-15.png",
    ],
  },
  {
    code: "SS-16",
    slug: "ss-16",
    name: "Brown Shell",
    category: "outerwear",
    price: "R 1,600",
    image: "/images/shop/ss-16.png",
    gallery: [
      "/images/shop/ss-16.png",
      "/images/shop/ss-16.png",
      "/images/shop/ss-16.png",
    ],
  },
  {
    code: "SS-17",
    slug: "ss-17",
    name: "Washed Denim",
    category: "bottoms",
    price: "R 1,250",
    image: "/images/shop/ss-17.png",
    gallery: [
      "/images/shop/ss-17.png",
      "/images/shop/ss-17.png",
      "/images/shop/ss-17.png",
    ],
  },
  {
    code: "SS-18",
    slug: "ss-18",
    name: "Cap",
    category: "accessories",
    price: "R 380",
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
