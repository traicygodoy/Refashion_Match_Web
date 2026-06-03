import { z } from 'zod';
import { MessageType } from '../enums/conversation.enum';

export const SendMessageSchema = z
  .object({
    content: z.string().max(5000, 'Mensagem muito longa').optional(),
    type: z.nativeEnum(MessageType).default(MessageType.TEXT),
  })
  .refine((data) => data.type === MessageType.SYSTEM || data.content || true, {
    message: 'Mensagens de texto precisam ter conteúdo',
  });

export type SendMessageDto = z.infer<typeof SendMessageSchema>;
