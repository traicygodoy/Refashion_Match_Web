import { z } from 'zod';
import { SwipeActionType } from '../enums/match.enum';

export const SwipeSchema = z
  .object({
    targetProductId: z.string().uuid().optional(),
    targetUserId: z.string().uuid().optional(),
    forProductId: z.string().uuid().optional(),
    action: z.nativeEnum(SwipeActionType, {
      errorMap: () => ({ message: 'Ação inválida: use LIKE ou PASS' }),
    }),
  })
  .refine(
    (data) =>
      (data.targetProductId && !data.targetUserId) ||
      (!data.targetProductId && data.targetUserId),
    {
      message:
        'Informe exatamente um alvo: targetProductId (profissional) ou targetUserId (consumidor)',
    },
  );

export type SwipeDto = z.infer<typeof SwipeSchema>;
