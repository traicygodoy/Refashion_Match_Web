'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Zap } from 'lucide-react';
import { useMatches } from '@/hooks/use-matches';
import { formatRelativeTime } from '@/lib/utils';

export default function MatchesPage() {
  const { data: matches, isLoading, isError } = useMatches();

  return (
    <div className="px-8 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Matches</h1>

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 animate-pulse"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-100 rounded w-2/3" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <p className="text-red-500 text-sm">Erro ao carregar matches.</p>
      )}

      {matches && matches.length === 0 && (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">💫</p>
          <h2 className="text-lg font-bold text-gray-700 mb-2">
            Nenhum match ainda
          </h2>
          <p className="text-sm text-gray-400 mb-6">
            Explore peças e dê likes para começar a fazer matches!
          </p>
          <Link
            href="/swipe"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary-400 transition-colors"
          >
            <Zap size={16} />
            Ir para Descobrir
          </Link>
        </div>
      )}

      {matches && matches.length > 0 && (
        <div className="space-y-3">
          {matches.map((match) => (
            <div
              key={match.id}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 items-center hover:shadow-sm transition-shadow"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 relative border border-gray-100">
                {match.product.images[0] ? (
                  <Image
                    src={match.product.images[0].url}
                    alt={match.product.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-200 text-2xl">
                    👗
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">
                  {match.product.title}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {match.consumer.name} ↔ {match.professional.name}
                </p>
                <span
                  className={`inline-block mt-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${
                    match.status === 'ACTIVE'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {match.status}
                </span>
              </div>
              <p className="text-xs text-gray-400 flex-shrink-0">
                {formatRelativeTime(match.matchedAt)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
