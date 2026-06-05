'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, Heart, RefreshCw } from 'lucide-react';
import { useFeed, useSwipe } from '@/hooks/use-matches';
import { formatCurrency } from '@/lib/utils';

const CONDITION_LABEL: Record<string, string> = {
  NEW: 'Novo',
  LIKE_NEW: 'Seminovo',
  GOOD: 'Bom estado',
  FAIR: 'Regular',
};

export default function SwipePage() {
  const [index, setIndex] = useState(0);
  const { data: feed, isLoading, refetch } = useFeed();
  const swipe = useSwipe();

  const current = feed?.[index];

  const handleSwipe = (action: 'LIKE' | 'PASS') => {
    if (!current) return;
    swipe.mutate(
      { targetProductId: current.id, action },
      { onSuccess: () => setIndex((i) => i + 1) },
    );
  };

  const handleReset = () => {
    setIndex(0);
    refetch();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
        <div className="w-72 h-96 bg-white rounded-3xl border border-gray-100 animate-pulse" />
      </div>
    );
  }

  if (!feed || feed.length === 0 || index >= feed.length || !current) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-4rem)] text-center px-6">
        <p className="text-5xl mb-4">✨</p>
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          Você viu tudo por agora!
        </h2>
        <p className="text-sm text-gray-400 mb-6">
          Novas peças aparecem diariamente.
        </p>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary-400 transition-colors"
        >
          <RefreshCw size={16} />
          Atualizar sugestões
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-6 py-8">
      <p className="text-sm text-gray-400 mb-6">
        {index + 1} de {feed.length} sugestões
      </p>

      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-3xl border border-gray-100 shadow-lg overflow-hidden">
        <div className="aspect-[4/5] relative bg-gray-50">
          {current.image ? (
            <Image
              src={current.image.url}
              alt={current.image.altText ?? current.title}
              fill
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-200 text-7xl">
              👗
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-5">
            <h2 className="text-white font-bold text-lg leading-tight">
              {current.title}
            </h2>
            <p className="text-white/80 text-sm mt-0.5">{current.owner.name}</p>
          </div>
        </div>

        <div className="px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="text-primary font-bold text-xl">
              {formatCurrency(current.price)}
            </span>
            <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">
              {CONDITION_LABEL[current.condition] ?? current.condition}
            </span>
          </div>
          {current.description && (
            <p className="text-xs text-gray-400 mt-2 line-clamp-2">
              {current.description}
            </p>
          )}
        </div>
      </div>

      {/* Botões */}
      <div className="flex gap-6 mt-6">
        <button
          onClick={() => handleSwipe('PASS')}
          disabled={swipe.isPending}
          className="w-16 h-16 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-red-300 hover:text-red-400 hover:scale-110 transition-all shadow-sm disabled:opacity-50"
        >
          <X size={28} />
        </button>
        <button
          onClick={() => handleSwipe('LIKE')}
          disabled={swipe.isPending}
          className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-400 hover:scale-110 transition-all shadow-md disabled:opacity-50"
        >
          <Heart size={28} />
        </button>
      </div>
    </div>
  );
}
