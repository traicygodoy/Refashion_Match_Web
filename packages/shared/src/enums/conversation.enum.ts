export const ConversationType = {
  DIRECT: 'DIRECT',
  PROJECT: 'PROJECT',
} as const;

export type ConversationType = (typeof ConversationType)[keyof typeof ConversationType];

export const MessageType = {
  TEXT: 'TEXT',
  MEDIA: 'MEDIA',
  SYSTEM: 'SYSTEM',
} as const;

export type MessageType = (typeof MessageType)[keyof typeof MessageType];

export const AttachmentType = {
  IMAGE: 'IMAGE',
  DOCUMENT: 'DOCUMENT',
  VIDEO: 'VIDEO',
  AUDIO: 'AUDIO',
} as const;

export type AttachmentType = (typeof AttachmentType)[keyof typeof AttachmentType];
