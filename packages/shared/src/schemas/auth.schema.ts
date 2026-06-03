import { z } from 'zod';
import { RoleName } from '../enums/role.enum';

export const RegisterSchema = z.object({
  name: z
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome muito longo'),
  email: z.string().email('Email inválido'),
  password: z
    .string()
    .min(6, 'Senha deve ter pelo menos 6 caracteres')
    .max(100, 'Senha muito longa'),
  role: z.enum(
    [RoleName.CONSUMER, RoleName.DESIGNER, RoleName.SEAMSTRESS],
    { errorMap: () => ({ message: 'Tipo de conta inválido' }) },
  ),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha obrigatória'),
});

export type LoginDto = z.infer<typeof LoginSchema>;
