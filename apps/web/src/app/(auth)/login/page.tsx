'use client';

import Link from 'next/link';
import { isAxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import type { LoginDto } from '@refashion/shared';
import { useIsSlow, useLogin, useWakeApi } from '@/hooks/use-auth';
import { DEMO_ACCOUNT } from '@/lib/demo-account';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/ui/logo';

function getErrorMessage(error: unknown) {
  if (isAxiosError(error) && error.response?.status === 401) {
    return 'E-mail ou senha incorretos. Confira e tente de novo.';
  }
  return 'Não conseguimos falar com o servidor. O problema não é a sua senha: tente de novo em instantes.';
}

export default function LoginPage() {
  useWakeApi();
  const login = useLogin();
  const isSlow = useIsSlow(login.isPending);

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
            <p
              role="alert"
              className="text-sm text-red-700 text-center bg-red-50 rounded-lg py-2 px-3"
            >
              {getErrorMessage(login.error)}
            </p>
          )}

          <div role="status">
            {isSlow && (
              <p className="text-sm text-primary-700 text-center bg-primary-50 rounded-lg py-2 px-3">
                Acordando o servidor. O primeiro acesso pode levar até 1 minuto.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={login.isPending}
            className="w-full py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-400 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {login.isPending ? 'Entrando...' : 'Entrar'}
          </button>

          <div className="border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => login.mutate(DEMO_ACCOUNT)}
              disabled={login.isPending}
              className="w-full py-2.5 border border-primary-500 text-primary-600 rounded-lg text-sm font-semibold hover:bg-primary-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Entrar como visitante
            </button>
            <p className="text-center text-xs text-gray-500 mt-2">
              Conheça o app sem criar conta, com dados fictícios.
            </p>
          </div>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Não tem conta?{' '}
          <Link href="/register" className="text-primary font-semibold hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}
