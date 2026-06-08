'use client';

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

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const router = useRouter();

  return useMutation({
    mutationFn: (dto: LoginDto) =>
      api
        .post<NestResponse<LoginData>>('/auth/login', dto)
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
