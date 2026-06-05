'use client';

import Link from 'next/link';
import { MessageSquare } from 'lucide-react';
import { useConversations } from '@/hooks/use-conversations';
import { useAuthStore } from '@/stores/auth.store';
import { formatRelativeTime, getInitials } from '@/lib/utils';

export default function ConversationsPage() {
  const { data: conversations, isLoading, isError } = useConversations();
  const userId = useAuthStore((s) => s.user?.id);

  return (
    <div className="px-8 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Conversas</h1>

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 animate-pulse"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-full flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-100 rounded w-1/2" />
                <div className="h-3 bg-gray-100 rounded w-3/4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <p className="text-red-500 text-sm">Erro ao carregar conversas.</p>
      )}

      {conversations && conversations.length === 0 && (
        <div className="text-center py-20">
          <MessageSquare className="mx-auto text-gray-200" size={48} />
          <h2 className="text-lg font-bold text-gray-700 mt-4 mb-2">
            Nenhuma conversa ainda
          </h2>
          <p className="text-sm text-gray-400">
            Faça um match para iniciar uma conversa!
          </p>
        </div>
      )}

      {conversations && conversations.length > 0 && (
        <div className="space-y-2">
          {conversations.map((conv) => {
            const other = conv.participants.find((p) => p.userId !== userId);
            const name = other?.name ?? 'Conversa';
            const isUnread = conv.unreadCount > 0;

            return (
              <Link
                key={conv.id}
                href={`/conversations/${conv.id}`}
                className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 items-center hover:shadow-sm hover:border-gray-200 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-semibold text-primary">
                    {getInitials(name)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p
                      className={`text-sm font-semibold truncate ${
                        isUnread ? 'text-gray-900' : 'text-gray-700'
                      }`}
                    >
                      {name}
                    </p>
                    {conv.lastMessageAt && (
                      <p className="text-xs text-gray-400 flex-shrink-0 ml-2">
                        {formatRelativeTime(conv.lastMessageAt)}
                      </p>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 truncate">
                    {conv.lastMessage?.content ?? 'Sem mensagens ainda'}
                  </p>
                </div>
                {isUnread && (
                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
