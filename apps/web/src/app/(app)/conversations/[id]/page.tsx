'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Send } from 'lucide-react';
import { useConversation, useMessages, useSendMessage } from '@/hooks/use-conversations';
import { useAuthStore } from '@/stores/auth.store';
import { cn, formatRelativeTime, getInitials } from '@/lib/utils';

export default function ConversationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const userId = useAuthStore((s) => s.user?.id);
  const { data: conversation } = useConversation(id);
  const { data: messages, isLoading } = useMessages(id);
  const sendMessage = useSendMessage(id);

  const otherParticipant = conversation?.participants.find((p) => p.userId !== userId);
  const headerName = otherParticipant?.name ?? 'Conversa';
  const [text, setText] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || sendMessage.isPending) return;
    sendMessage.mutate(trimmed, { onSuccess: () => setText('') });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3 flex-shrink-0">
        <Link
          href="/conversations"
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-xs font-semibold text-primary">💬</span>
        </div>
        <h2 className="font-semibold text-gray-800">{headerName}</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
        {isLoading && (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                <div className="bg-gray-100 rounded-2xl h-10 animate-pulse w-48" />
              </div>
            ))}
          </div>
        )}

        {messages?.map((msg) => {
          const isMe = msg.sender.id === userId;
          return (
            <div
              key={msg.id}
              className={cn('flex gap-2', isMe ? 'justify-end' : 'justify-start')}
            >
              {!isMe && (
                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 self-end">
                  <span className="text-xs font-medium text-gray-500">
                    {getInitials(msg.sender.name)}
                  </span>
                </div>
              )}
              <div
                className={cn(
                  'max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm',
                  isMe
                    ? 'bg-primary text-white rounded-br-sm'
                    : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm shadow-sm',
                )}
              >
                <p className="leading-relaxed">{msg.content}</p>
                <p
                  className={cn(
                    'text-xs mt-1',
                    isMe ? 'text-white/60' : 'text-gray-400',
                  )}
                >
                  {formatRelativeTime(msg.createdAt)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-100 px-4 py-3 flex gap-2 items-end flex-shrink-0">
        <textarea
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite uma mensagem..."
          className="flex-1 resize-none border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 max-h-32"
        />
        <button
          onClick={handleSend}
          disabled={!text.trim() || sendMessage.isPending}
          className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white hover:bg-primary-400 transition-colors disabled:opacity-40 flex-shrink-0"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
