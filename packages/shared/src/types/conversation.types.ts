import { ConversationType, MessageType, AttachmentType } from '../enums/conversation.enum';

export interface MessageAttachment {
  id: string;
  url: string;
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
  type: AttachmentType;
  width?: number;
  height?: number;
  duration?: number;
  thumbnailUrl?: string;
}

export interface MessageSender {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  sender: MessageSender;
  content?: string;
  type: MessageType;
  attachments: MessageAttachment[];
  createdAt: string;
}

export interface ConversationParticipant {
  userId: string;
  name: string;
  avatarUrl?: string;
  lastReadAt?: string;
}

export interface Conversation {
  id: string;
  type: ConversationType;
  participants: ConversationParticipant[];
  lastMessage?: Message;
  lastMessageAt?: string;
  unreadCount: number;
  createdAt: string;
}
