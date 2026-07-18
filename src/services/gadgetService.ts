import { api } from '@/lib/api';
import type { IGadget, GadgetFilters, PaginatedResponse, SingleResponse, CreateGadgetInput } from '@/types/gadget';

export const fetchGadgets = async (filters: GadgetFilters = {}): Promise<PaginatedResponse<IGadget>> => {
  const params = new URLSearchParams();
  
  if (filters.search) params.append('search', filters.search);
  if (filters.category && filters.category !== 'All') params.append('category', filters.category);
  if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
  if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
  if (filters.minRating) params.append('minRating', filters.minRating.toString());
  if (filters.sort) params.append('sort', filters.sort);
  if (filters.page) params.append('page', filters.page.toString());
  if (filters.limit) params.append('limit', filters.limit.toString());
  if (filters.seller) params.append('seller', filters.seller);

  const response = await api.get<PaginatedResponse<IGadget>>(`/gadgets?${params.toString()}`);
  return response.data;
};

export const fetchGadgetById = async (id: string): Promise<SingleResponse<IGadget>> => {
  const response = await api.get<SingleResponse<IGadget>>(`/gadgets/${id}`);
  return response.data;
};

export const createGadget = async (data: CreateGadgetInput): Promise<SingleResponse<IGadget>> => {
  const response = await api.post<SingleResponse<IGadget>>('/gadgets', data);
  return response.data;
};

export const updateGadget = async (id: string, data: Partial<CreateGadgetInput>): Promise<SingleResponse<IGadget>> => {
  const response = await api.put<SingleResponse<IGadget>>(`/gadgets/${id}`, data);
  return response.data;
};

export const deleteGadget = async (id: string): Promise<void> => {
  await api.delete(`/gadgets/${id}`);
};

export const generateDescription = async (data: { title: string; category: string; features?: string }): Promise<string> => {
  const response = await api.post<{ status: string; data: { description: string } }>('/gadgets/generate-description', data);
  return response.data.data.description;
};
