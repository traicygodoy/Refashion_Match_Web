'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import type { RegisterDto } from '@refashion/shared';
import { useRegister } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/ui/logo';
import type { AxiosError } from 'axios';

type FormData = RegisterDto & { confirmPassword: string };

const ROLE_OPTIONS = [
  { value: 'CONSUMER', label: 'Consumidor' },
  { value: 'DESIGNER', label: 'Designer' },
  { value: 'SEAMSTRESS', label: 'Costureira' },
] as const;

export default function RegisterPage() {
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const password = watch('password');

  function onSubmit({ confirmPassword: _ignored, ...dto }: FormData) {
    registerMutation.mutate(dto);
  }

  const apiError = registerMutation.error as AxiosError<{ error: { message: string } }> | null;
  const errorMessage =
    apiError?.response?.status === 409
      ? 'Este email já está em uso.'
      : apiError
        ? 'Ocorreu um erro ao criar sua conta. Tente novamente.'
        : null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <Logo size="lg" />
          <p className="mt-3 text-sm text-gray-500">Crie sua conta</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nome
            </label>
            <input
              type="text"
              autoComplete="name"
              {...register('name', {
                required: 'Nome obrigatório',
                minLength: { value: 2, message: 'Nome muito curto' },
              })}
              className={cn(
                'w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow',
                errors.name ? 'border-red-400' : 'border-gray-200',
              )}
              placeholder="Seu nome completo"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              autoComplete="email"
              {...register('email', {
                required: 'Email obrigatório',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Email inválido',
                },
              })}
              className={cn(
                'w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow',
                errors.email ? 'border-red-400' : 'border-gray-200',
              )}
              placeholder="seu@email.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Senha
            </label>
            <input
              type="password"
              autoComplete="new-password"
              {...register('password', {
                required: 'Senha obrigatória',
                minLength: { value: 6, message: 'Mínimo 6 caracteres' },
              })}
              className={cn(
                'w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow',
                errors.password ? 'border-red-400' : 'border-gray-200',
              )}
              placeholder="••••••"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirmar senha
            </label>
            <input
              type="password"
              autoComplete="new-password"
              {...register('confirmPassword', {
                required: 'Confirme sua senha',
                validate: (v) => v === password || 'As senhas não coincidem',
              })}
              className={cn(
                'w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow',
                errors.confirmPassword ? 'border-red-400' : 'border-gray-200',
              )}
              placeholder="••••••"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo de conta
            </label>
            <select
              {...register('role', { required: 'Selecione um tipo de conta' })}
              className={cn(
                'w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow bg-white',
                errors.role ? 'border-red-400' : 'border-gray-200',
              )}
              defaultValue=""
            >
              <option value="" disabled>Selecione...</option>
              {ROLE_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            {errors.role && (
              <p className="mt-1 text-xs text-red-500">{errors.role.message}</p>
            )}
          </div>

          {errorMessage && (
            <p className="text-xs text-red-500 text-center bg-red-50 rounded-lg py-2 px-3">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={registerMutation.isPending}
            className="w-full py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-400 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {registerMutation.isPending ? 'Criando conta...' : 'Criar Conta'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Já tem uma conta?{' '}
          <Link href="/login" className="text-primary font-semibold hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
