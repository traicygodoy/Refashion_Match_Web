'use client';

import Link from 'next/link';
import { ShoppingBag, Zap, Heart, MessageSquare, Bell } from 'lucide-react';
import { useAuthStore } from '@/stores/auth.store';

const SHORTCUTS = [
  {
    href: '/marketplace',
    icon: ShoppingBag,
    label: 'Marketplace',
    desc: 'Explore peças disponíveis para transformação',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    href: '/swipe',
    icon: Zap,
    label: 'Descobrir',
    desc: 'Deslize e dê likes nas peças que curtir',
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    href: '/matches',
    icon: Heart,
    label: 'Matches',
    desc: 'Veja seus matches com profissionais',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    href: '/conversations',
    icon: MessageSquare,
    label: 'Conversas',
    desc: 'Chat com designers e costureiras',
    color: 'bg-primary/10 text-primary',
  },
  {
    href: '/notifications',
    icon: Bell,
    label: 'Notificações',
    desc: 'Atualizações, alertas e novidades',
    color: 'bg-purple-50 text-purple-600',
  },
];

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        Olá, {user?.name?.split(' ')[0]}! 👋
      </h1>
      <p className="text-sm text-gray-400 mb-8">
        O que você quer fazer hoje?
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SHORTCUTS.map(({ href, icon: Icon, label, desc, color }) => (
          <Link
            key={href}
            href={href}
            className="bg-white rounded-2xl border border-gray-100 p-5 flex items-start gap-4 hover:shadow-sm hover:border-gray-200 transition-all group"
          >
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}
            >
              <Icon size={22} />
            </div>
            <div>
              <p className="font-semibold text-gray-800 group-hover:text-primary transition-colors">
                {label}
              </p>
              <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                {desc}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {user?.roles && user.roles.length > 0 && (
        <div className="mt-8 pt-8 border-t border-gray-100">
          <p className="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wide">
            Seus papéis
          </p>
          <div className="flex gap-2 flex-wrap">
            {user.roles.map((role) => (
              <span
                key={role}
                className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
