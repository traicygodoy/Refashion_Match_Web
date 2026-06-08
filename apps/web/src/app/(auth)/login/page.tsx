'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import type { LoginDto } from '@refashion/shared';
import { useLogin } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/ui/logo';

export default function LoginPage() {
  const login = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <Logo size="lg" />
          <p className="mt-3 text-sm text-gray-500">Entre na sua conta</p>
        </div>

        <form
          onSubmit={handleSubmit((data) => login.mutate(data))}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4"
        >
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
              autoComplete="current-password"
              {...register('password', { required: 'Senha obrigatória' })}
              className={cn(
                'w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow',
                errors.password ? 'border-red-400' : 'border-gray-200',
              )}
              placeholder="••••••"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {login.isError && (
            <p className="text-xs text-red-500 text-center bg-red-50 rounded-lg py-2 px-3">
              Email ou senha inválidos. Tente novamente.
            </p>
          )}

          <button
            type="submit"
            disabled={login.isPending}
            className="w-full py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-400 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {login.isPending ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Não tem conta?{' '}
          <Link href="/register" className="text-primary font-semibold hover:underline">
            Cadastre-se
          </Link>
        </p>

        <p className="text-center text-xs text-gray-400 mt-2">
          Credenciais de demonstração:{' '}
          <span className="font-mono text-gray-600">demo@refashion.com</span>
        </p>
      </div>
    </div>
  );
}
