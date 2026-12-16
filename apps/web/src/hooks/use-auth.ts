'use client';

import { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import type { AuthUser, LoginDto, RegisterDto } from '@refashion/shared';

interface NestResponse<T> {
  data: T;
}

interface LoginData {
  accessToken: string;
  user: AuthUser;
}

// A API gratuita dorme sem uso e leva até 1 minuto para acordar.
const LOGIN_TIMEOUT_MS = 90_000;
const SLOW_LOGIN_MS = 4_000;

/** Acorda a API assim que a tela abre, enquanto a pessoa ainda está lendo. */
export function useWakeApi() {
  useEffect(() => {
    api.get('/products', { params: { limit: 1 } }).catch(() => undefined);
  }, []);
}

/** Fica true quando a espera passa do normal, para explicar a demora. */
export function useIsSlow(isPending: boolean) {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (!isPending) return;
    const timer = setTimeout(() => setIsSlow(true), SLOW_LOGIN_MS);
    return () => {
      clearTimeout(timer);
      setIsSlow(false);
    };
  }, [isPending]);

  return isSlow;
}

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const router = useRouter();

  return useMutation({
    mutationFn: (dto: LoginDto) =>
      api
        .post<NestResponse<LoginData>>('/auth/login', dto, { timeout: LOGIN_TIMEOUT_MS })
        .then((r) => r.data),
    onSuccess: (result) => {
      setAuth(result.data.accessToken, result.data.user);
      router.replace('/dashboard');
    },
  });
}

export function useRegister() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const router = useRouter();

  return useMutation({
    mutationFn: (dto: RegisterDto) =>
      api
        .post<NestResponse<LoginData>>('/auth/register', dto)
        .then((r) => r.data),
    onSuccess: (result) => {
      setAuth(result.data.accessToken, result.data.user);
      router.replace('/dashboard');
    },
  });
}

export function useLogout() {
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const router = useRouter();

  return () => {
    clearAuth();
    router.replace('/login');
  };
}
