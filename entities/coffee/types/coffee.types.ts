export type Coffee = {
  id: string;
  name: string;
  base_price: number;

  sku?: string | null;
  subcategory?: string | null;
  temperature?: string | null;
  brew_method?: string | null;
  roast_level?: string | null;
  espresso_shots?: number | null;
  description?: string | null;
  sizes?: unknown;
  milk_options: string[];
  calories?: number | null;
  caffeine_mg?: number | null;
  dietary_tags: string[];
  in_stock: boolean;
  featured: boolean;
  image_url?: string | null;
};