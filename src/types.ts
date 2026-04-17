export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  rating: number;
  reviews: number;
  gradient: string;
  /** 
   * Replace with your Google Drive mockup image URL.
   * Example: "/images/mock1.jpg" after adding to public/
   * Or a Google Drive direct link: https://drive.google.com/uc?export=view&id=YOUR_FILE_ID
   */
  image?: string;
  popular: boolean;
  isNew?: boolean;
  sale?: boolean;
  inStock: boolean;
  tags: string[];
  sizes?: string[];
  colors?: { name: string; class: string }[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface FilterState {
  search: string;
  category: string[];
  priceRange: [number, number];
  sortBy: string;
}
