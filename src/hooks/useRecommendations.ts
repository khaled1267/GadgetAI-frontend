import { useQuery } from '@tanstack/react-query';
import { fetchAIRecommendations } from '@/services/chatService';

export const useRecommendations = () => {
  return useQuery({
    queryKey: ['recommendations'],
    queryFn: fetchAIRecommendations,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};
