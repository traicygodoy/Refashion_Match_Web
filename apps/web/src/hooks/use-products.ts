'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface ProductImage {
  id: string;
  url: string;
  altText?: string;
  order: number;
}

export interface ProductOwner {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  title: string;
  description?: string;
  price: number;
  category: string;
  condition: string;
  status: string;
  owner: ProductOwner;
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface PaginatedProducts {
  data: Product[];
  meta: PaginationMeta;
}

export interface ProductFilters {
  category?: string;
  condition?: string;
  priceMin?: number;
  priceMax?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: string;
}

export function useProducts(filters?: ProductFilters) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () =>
      api
        .get<PaginatedProducts>('/products', { params: filters })
        .then((r) => r.data),
  });
}

export function useProduct(id: string | null) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () =>
      api
        .get<{ data: Product }>(`/products/${id}`)
        .then((r) => r.data.data),
    enabled: !!id,
  });
}
