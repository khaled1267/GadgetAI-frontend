import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchGadgets, fetchGadgetById, createGadget, updateGadget, deleteGadget, generateDescription } from '@/services/gadgetService';
import type { GadgetFilters, CreateGadgetInput } from '@/types/gadget';

export const useGadgets = (filters: GadgetFilters) => {
  return useQuery({
    queryKey: ['gadgets', filters],
    queryFn: () => fetchGadgets(filters),
  });
};

export const useGadget = (id: string) => {
  return useQuery({
    queryKey: ['gadgets', id],
    queryFn: () => fetchGadgetById(id),
    enabled: !!id,
  });
};

export const useCreateGadget = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateGadgetInput) => createGadget(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gadgets'] });
    },
  });
};

export const useUpdateGadget = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateGadgetInput> }) => updateGadget(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['gadgets'] });
      queryClient.invalidateQueries({ queryKey: ['gadgets', variables.id] });
    },
  });
};

export const useDeleteGadget = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => deleteGadget(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gadgets'] });
    },
  });
};

export const useGenerateDescription = () => {
  return useMutation({
    mutationFn: (data: { title: string; category: string; features?: string }) => generateDescription(data),
  });
};
