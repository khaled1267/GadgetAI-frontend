import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface IUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatarUrl?: string;
}

export interface MeResponse {
  status: string;
  user: IUser;
}

export const useProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const response = await api.get<MeResponse>('/auth/me');
      return response.data.user;
    },
    // Only run if token is present in localStorage
    enabled: typeof window !== 'undefined' && !!localStorage.getItem('token'),
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes stale time
  });
};
