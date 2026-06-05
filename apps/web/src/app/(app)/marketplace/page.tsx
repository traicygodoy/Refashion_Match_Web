'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useProducts, type ProductFilters } from '@/hooks/use-products';
import { formatCurrency } from '@/lib/utils';

const CATEGORIES = [
  { value: '', label: 'Todas' },
  { value: 'JACKET', label: 'Jaquetas' },
  { value: 'SHIRT', label: 'Camisas' },
  { value: 'DRESS', label: 'Vestidos' },
  { value: 'PANTS', label: 'Calças' },
  { value: 'SHOES', label: 'Calçados' },
  { value: 'ACCESSORY', label: 'Acessórios' },
  { value: 'OTHER', label: 'Outros' },
];

const CONDITION_LABEL: Record<string, string> = {
  NEW: 'Novo',
  LIKE_NEW: 'Seminovo',
  GOOD: 'Bom estado',
  FAIR: 'Regular',
};

export default function MarketplacePage() {
  const [filters, setFilters] = useState<ProductFilters>({
    page: 1,
    limit: 12,
  });

  const { data, isLoading, isError } = useProducts(filters);

  return (
    <div className="px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Marketplace</h1>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map(({ value, label }) => (
          <button
            key={value}
            onClick={() =>
              setFilters((f) => ({
                ...f,
                category: value || undefined,
                page: 1,
              }))
            }
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              (filters.category ?? '') === value
                ? 'bg-primary text-white border-primary'
                : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Estados */}
      {isLoading && (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse"
            >
              <div className="aspect-square bg-gray-100" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-100 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <p className="text-center text-red-500 py-12">
          Erro ao carregar produtos. Tente novamente.
        </p>
      )}

      {data && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {data.data.map((product) => (
              <Link
                key={product.id}
                href={`/marketplace/${product.id}`}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md hover:border-gray-200 transition-all group"
              >
                <div className="aspect-square relative bg-gray-50 overflow-hidden">
                  {product.images[0] ? (
                    <Image
                      src={product.images[0].url}
                      alt={product.images[0].altText ?? product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300 text-4xl">
                      👗
                    </div>
                  )}
                  <span className="absolute top-2 right-2 bg-white/90 text-xs font-medium px-2 py-0.5 rounded-full text-gray-600">
                    {CONDITION_LABEL[product.condition] ?? product.condition}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {product.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">
                    {product.owner.name}
                  </p>
                  <p className="text-primary font-bold text-sm mt-1">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {data.data.length === 0 && (
            <p className="text-center text-gray-400 py-16">
              Nenhum produto encontrado.
            </p>
          )}

          {/* Paginação */}
          {data.meta.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                disabled={filters.page === 1}
                onClick={() => setFilters((f) => ({ ...f, page: (f.page ?? 1) - 1 }))}
                className="px-4 py-2 text-sm border border-gray-200 rounded-lg disabled:opacity-40 hover:border-primary transition-colors"
              >
                Anterior
              </button>
              <span className="px-4 py-2 text-sm text-gray-500">
                {filters.page} / {data.meta.totalPages}
              </span>
              <button
                disabled={filters.page === data.meta.totalPages}
                onClick={() => setFilters((f) => ({ ...f, page: (f.page ?? 1) + 1 }))}
                className="px-4 py-2 text-sm border border-gray-200 rounded-lg disabled:opacity-40 hover:border-primary transition-colors"
              >
                Próxima
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
