'use client';

import { Bell, CheckCheck } from 'lucide-react';
import {
  useNotifications,
  useMarkAllRead,
  useMarkRead,
} from '@/hooks/use-notifications';
import { formatRelativeTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

const TYPE_ICON: Record<string, string> = {
  MATCH: '💫',
  MESSAGE: '💬',
  PROJECT_STATUS: '📋',
  GREEN_POINT: '🌿',
  SYSTEM: '🔔',
};

export default function NotificationsPage() {
  const { data, isLoading, isError } = useNotifications();
  const markAllRead = useMarkAllRead();
  const markRead = useMarkRead();

  const unread = data?.data.filter((n) => !n.readAt).length ?? 0;

  return (
    <div className="px-8 py-8 max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Notificações</h1>
        {unread > 0 && (
          <button
            onClick={() => markAllRead.mutate()}
            disabled={markAllRead.isPending}
            className="flex items-center gap-1.5 text-sm text-primary hover:text-primary-400 font-medium transition-colors disabled:opacity-50"
          >
            <CheckCheck size={16} />
            Marcar todas como lidas
          </button>
        )}
      </div>

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 animate-pulse"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-full flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-100 rounded w-2/3" />
                <div className="h-3 bg-gray-100 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <p className="text-red-500 text-sm">Erro ao carregar notificações.</p>
      )}

      {data && data.data.length === 0 && (
        <div className="text-center py-20">
          <Bell className="mx-auto text-gray-200" size={48} />
          <h2 className="text-lg font-bold text-gray-700 mt-4 mb-2">
            Tudo em dia!
          </h2>
          <p className="text-sm text-gray-400">
            Nenhuma notificação no momento.
          </p>
        </div>
      )}

      {data && data.data.length > 0 && (
        <div className="space-y-2">
          {data.data.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                if (!notif.readAt) markRead.mutate(notif.id);
              }}
              className={cn(
                'bg-white rounded-2xl border p-4 flex gap-4 cursor-pointer transition-all hover:shadow-sm',
                notif.readAt
                  ? 'border-gray-100 opacity-70'
                  : 'border-primary/20 bg-primary/5',
              )}
            >
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-xl flex-shrink-0 border border-gray-100">
                {TYPE_ICON[notif.type] ?? '🔔'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={cn(
                      'text-sm font-semibold',
                      notif.readAt ? 'text-gray-600' : 'text-gray-900',
                    )}
                  >
                    {notif.title}
                  </p>
                  <p className="text-xs text-gray-400 flex-shrink-0">
                    {formatRelativeTime(notif.createdAt)}
                  </p>
                </div>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  {notif.body}
                </p>
              </div>
              {!notif.readAt && (
                <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
