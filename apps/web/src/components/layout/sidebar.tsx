'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Zap,
  Heart,
  MessageSquare,
  Bell,
  LogOut,
  X,
} from 'lucide-react';
import { cn, getInitials } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { useLogout } from '@/hooks/use-auth';
import { useUnreadCount } from '@/hooks/use-notifications';
import { Logo } from '@/components/ui/logo';

const NAV_ITEMS = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/marketplace', icon: ShoppingBag, label: 'Marketplace' },
  { href: '/swipe', icon: Zap, label: 'Descobrir' },
  { href: '/matches', icon: Heart, label: 'Matches' },
  { href: '/conversations', icon: MessageSquare, label: 'Conversas' },
  { href: '/notifications', icon: Bell, label: 'Notificações', badge: true },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const { data: unreadCount } = useUnreadCount();

  return (
    <aside
      className={cn(
        // Base: full height, fixed, white, z-index above content
        'fixed left-0 top-0 h-full w-64 md:w-56 bg-white border-r border-gray-100',
        'flex flex-col z-40 transition-transform duration-300 ease-in-out',
        // Desktop: always visible, no animation needed
        'md:translate-x-0',
        // Mobile: slide in/out based on isOpen
        isOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full md:translate-x-0',
      )}
    >
      {/* Header with logo + close button (mobile) */}
      <div className="px-4 py-4 border-b border-gray-100 flex items-center justify-between">
        <Logo size="sm" />
        <button
          onClick={onClose}
          className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
          aria-label="Fechar menu"
        >
          <X size={20} />
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ href, icon: Icon, label, badge }) => {
          const isActive =
            pathname === href || pathname.startsWith(`${href}/`);
          const showBadge = badge && unreadCount && unreadCount > 0;

          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn(
                'flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
              )}
            >
              <span className="flex items-center gap-3">
                <Icon size={18} />
                {label}
              </span>
              {showBadge && (
                <span className="text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center font-bold flex-shrink-0">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User + logout */}
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3 mb-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-primary">
              {user ? getInitials(user.name) : '?'}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={() => { onClose?.(); logout(); }}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={16} />
          Sair
        </button>
      </div>
    </aside>
  );
}
