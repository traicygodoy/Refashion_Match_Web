'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface FeedItem {
  id: string;
  title: string;
  description?: string;
  price: number;
  category: string;
  condition: string;
  owner: { id: string; name: string };
  image: { url: string; altText?: string } | null;
}

export interface Match {
  id: string;
  product: {
    id: string;
    title: string;
    images: { id: string; url: string }[];
  };
  consumer: { id: string; name: string };
  professional: { id: string; name: string };
  status: string;
  conversationId?: string;
  matchedAt: string;
}

export function useFeed() {
  return useQuery({
    queryKey: ['matches', 'feed'],
    queryFn: () =>
      api.get<{ data: FeedItem[] }>('/matches/feed').then((r) => r.data.data),
  });
}

export function useMatches() {
  return useQuery({
    queryKey: ['matches'],
    queryFn: () =>
      api.get<{ data: Match[] }>('/matches').then((r) => r.data.data),
  });
}

export function useSwipe() {
  return useMutation({
    mutationFn: (dto: {
      targetProductId?: string;
      targetUserId?: string;
      forProductId?: string;
      action: 'LIKE' | 'PASS';
    }) => api.post('/matches/swipe', dto).then((r) => r.data),
    // Feed é controlado pelo index local do SwipePage — não refetch aqui para
    // evitar que o array encolha enquanto o index avança, pulando cards.
  });
}
