import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().default(3001),

  DATABASE_URL: z.string().url('DATABASE_URL deve ser uma URL válida'),

  JWT_ACCESS_SECRET: z
    .string()
    .min(32, 'JWT_ACCESS_SECRET deve ter pelo menos 32 caracteres'),
  JWT_REFRESH_SECRET: z
    .string()
    .min(32, 'JWT_REFRESH_SECRET deve ter pelo menos 32 caracteres'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),

  CORS_ORIGIN: z.string().default('http://localhost:3000'),

  STORAGE_ENDPOINT: z.string().min(1, 'STORAGE_ENDPOINT é obrigatório'),
  STORAGE_ACCESS_KEY: z.string().min(1, 'STORAGE_ACCESS_KEY é obrigatório'),
  STORAGE_SECRET_KEY: z.string().min(1, 'STORAGE_SECRET_KEY é obrigatório'),
  STORAGE_BUCKET: z.string().min(1, 'STORAGE_BUCKET é obrigatório'),
  STORAGE_PUBLIC_URL: z.string().min(1, 'STORAGE_PUBLIC_URL é obrigatório'),
  STORAGE_REGION: z.string().default('us-east-1'),
});

export type Env = z.infer<typeof EnvSchema>;

export default (): Env => {
  const result = EnvSchema.safeParse(process.env);

  if (!result.success) {
    console.error('\n❌ Variáveis de ambiente inválidas ou ausentes:');
    const errors = result.error.flatten().fieldErrors;
    Object.entries(errors).forEach(([field, messages]) => {
      console.error(`  ${field}: ${messages?.join(', ')}`);
    });
    console.error('\nCopie apps/api/.env.example para apps/api/.env e preencha os valores.\n');
    process.exit(1);
  }

  return result.data;
};
