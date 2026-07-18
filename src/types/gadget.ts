// ─── Gadget Types ────────────────────────────────────────────────────────────

export interface IGadget {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  brand: string;
  specs: Record<string, string>;
  aiFeatures: string[];
  seller: string | { _id: string; name: string; email: string; avatarUrl?: string };
  rating: number;
  stock: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface GadgetFilters {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sort?: 'price_asc' | 'price_desc' | 'rating' | 'newest';
  page?: number;
  limit?: number;
  seller?: string;
}

export interface PaginatedResponse<T> {
  status: 'success' | 'fail' | 'error';
  results: number;
  total: number;
  page: number;
  totalPages: number;
  data: T[];
}

export interface SingleResponse<T> {
  status: 'success' | 'fail' | 'error';
  data: T;
}

export interface CreateGadgetInput {
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  brand: string;
  stock: number;
  aiFeatures?: string[];
  tags?: string[];
  specs?: Record<string, string>;
}
