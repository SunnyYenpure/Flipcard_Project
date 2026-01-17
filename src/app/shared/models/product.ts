export interface Iproducts {
  _id: string;
  title: string;
  seller_name: string;
  brand: string;
  description: string;

  initial_price: number;
  final_price: number;
  currency: string;
  discount: string;

  availability: string;
  is_available: boolean;

  rating: number;
  reviews_count: number;

  categories: string[];
  features: string[];
  images: string[];

  image_url: string;
  url: string;

  item_weight: string;
  product_dimensions: string;

  // variations: {
  //   asin: string;
  //   color: string;
  //   name: string;
  //   size: string;
  //   price: number;
  //   currency: string;
  //   image: string;
  //   unit_price: number | null;
  // }[];
variations: {
    asin: string;
    color: string;
    name: string;
    size: string;
    price: number;
    currency: string;
    image: string;
    unit_price: number | null;
  }[];
  buybox_prices: {
    discount: string;
    final_price: number;
    initial_price: number;
    unit_price: number | null;
    sns_price?: {
      base_price: number;
      tiered_price: number;
    };
  };
    isWishlisted?: boolean;


  delivery: string[];
}
