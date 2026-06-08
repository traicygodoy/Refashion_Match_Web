'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface ConversationParticipant {
  userId: string;
  name: string;
}

export interface LastMessage {
  id: string;
  content?: string;
  sender: { id: string; name: string };
  createdAt: string;
}

export interface Conversation {
  id: string;
  type: string;
  participants: ConversationParticipant[];
  lastMessage?: LastMessage;
  lastMessageAt?: string;
  unreadCount: number;
  createdAt: string;
}

export interface ConversationDetail {
  id: string;
  type: string;
  participants: ConversationParticipant[];
}

export interface Message {
  id: string;
  conversationId: string;
  sender: { id: string; name: string };
  content?: string;
  type: string;
  attachments: unknown[];
  createdAt: string;
}

export function useConversations() {
  return useQuery({
    queryKey: ['conversations'],
    queryFn: () =>
      api
        .get<{ data: Conversation[] }>('/conversations')
        .then((r) => r.data.data),
  });
}

export function useConversation(id: string | null) {
  return useQuery({
    queryKey: ['conversation', id],
    queryFn: () =>
      api
        .get<{ data: ConversationDetail }>(`/conversations/${id}`)
        .then((r) => r.data.data),
    enabled: !!id,
  });
}

export function useMessages(conversationId: string | null) {
  return useQuery({
    queryKey: ['messages', conversationId],
    queryFn: () =>
      api
        .get<{ data: Message[]; meta: unknown }>(
          `/conversations/${conversationId}/messages`,
          { params: { limit: 100 } },
        )
        .then((r) => r.data.data),
    enabled: !!conversationId,
  });
}

export function useSendMessage(conversationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) =>
      api
        .post(`/conversations/${conversationId}/messages`, { content, type: 'TEXT' })
        .then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', conversationId] });
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    },
  });
}

export function useCreateConversationFromMatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (matchId: string) =>
      api
        .post<{ data: { conversationId: string } }>(`/conversations/from-match/${matchId}`)
        .then((r) => r.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      queryClient.invalidateQueries({ queryKey: ['matches'] });
    },
  });
}