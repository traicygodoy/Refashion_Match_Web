'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useProduct } from '@/hooks/use-products';
import { formatCurrency, formatDate } from '@/lib/utils';

const CONDITION_LABEL: Record<string, string> = {
  NEW: 'Novo',
  LIKE_NEW: 'Seminovo',
  GOOD: 'Bom estado',
  FAIR: 'Regular',
};

const CATEGORY_LABEL: Record<string, string> = {
  JACKET: 'Jaqueta',
  SHIRT: 'Camisa',
  DRESS: 'Vestido',
  PANTS: 'Calça',
  SHOES: 'Calçado',
  ACCESSORY: 'Acessório',
  OTHER: 'Outro',
};

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError } = useProduct(id);

  if (isLoading) {
    return (
      <div className="px-8 py-8 max-w-4xl">
        <div className="animate-pulse space-y-6">
          <div className="h-6 bg-gray-100 rounded w-32" />
          <div className="aspect-square bg-gray-100 rounded-2xl max-w-md" />
          <div className="space-y-3">
            <div className="h-8 bg-gray-100 rounded w-2/3" />
            <div className="h-5 bg-gray-100 rounded w-24" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="px-8 py-8">
        <Link href="/marketplace" className="text-primary text-sm flex items-center gap-1 mb-4">
          <ArrowLeft size={16} /> Voltar ao marketplace
        </Link>
        <p className="text-red-500">Produto não encontrado.</p>
      </div>
    );
  }

  return (
    <div className="px-8 py-8 max-w-4xl">
      <Link
        href="/marketplace"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft size={16} />
        Voltar ao marketplace
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Imagem */}
        <div className="space-y-3">
          <div className="aspect-square relative bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
            {product.images[0] ? (
              <Image
                src={product.images[0].url}
                alt={product.images[0].altText ?? product.title}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300 text-6xl">
                👗
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.slice(1, 4).map((img) => (
                <div
                  key={img.id}
                  className="w-16 h-16 relative rounded-lg overflow-hidden border border-gray-100"
                >
                  <Image
                    src={img.url}
                    alt={img.altText ?? ''}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detalhes */}
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{product.title}</h1>
            <p className="text-3xl font-bold text-primary mt-2">
              {formatCurrency(product.price)}
            </p>
          </div>

          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
              {CATEGORY_LABEL[product.category] ?? product.category}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
              {CONDITION_LABEL[product.condition] ?? product.condition}
            </span>
          </div>

          {product.description && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-1">
                Descrição
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
              Vendido por
            </h3>
            <p className="text-sm font-semibold text-gray-800">
              {product.owner.name}
            </p>
          </div>

          <p className="text-xs text-gray-400">
            Publicado em {formatDate(product.createdAt)}
          </p>

          <button className="w-full py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-400 transition-colors">
            Tenho interesse
          </button>
        </div>
      </div>
    </div>
  );
}
