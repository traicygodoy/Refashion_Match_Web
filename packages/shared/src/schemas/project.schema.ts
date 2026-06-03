import { z } from 'zod';
import { ProjectStatus } from '../enums/project.enum';

export const CreateProjectSchema = z.object({
  matchId: z.string().uuid('ID de match inválido'),
  title: z
    .string()
    .min(3, 'Título deve ter pelo menos 3 caracteres')
    .max(100, 'Título muito longo'),
  description: z.string().max(2000).optional(),
  agreedPrice: z
    .number()
    .positive('Valor deve ser positivo')
    .multipleOf(0.01)
    .optional(),
});

export type CreateProjectDto = z.infer<typeof CreateProjectSchema>;

export const UpdateProjectStatusSchema = z.object({
  status: z.nativeEnum(ProjectStatus, {
    errorMap: () => ({ message: 'Status inválido' }),
  }),
  cancelReason: z.string().max(500).optional(),
});

export type UpdateProjectStatusDto = z.infer<typeof UpdateProjectStatusSchema>;
