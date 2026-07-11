import React from 'react';
import {
  Home,
  Car,
  Wrench,
  Megaphone,
  Users,
  Crown,
  Moon,
  Languages,
  User,
  MessageCircle,
  LogOut,
  Mail,
  CheckCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
  isDarkMode?: boolean;
  onThemeToggle?: () => void;
  onLanguageToggle?: () => void;
}

interface NavItem {
  icon: React.ElementType;
  label: string;
  href?: string;
  isActive?: boolean;
  isPremium?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  className,
  isDarkMode = true,
  onThemeToggle,
  onLanguageToggle,
}) => {
  const mainNavItems: NavItem[] = [
    { icon: Home, label: 'Главная', href: '/' },
    { icon: Car, label: 'Автомобили', href: '/cars' },
    { icon: Wrench, label: 'Автозапчасти', href: '/parts' },
    { icon: Megaphone, label: 'Объявления', href: '/ads' },
    { icon: Users, label: 'Продавцы', href: '/sellers' },
    { icon: Crown, label: 'Tmcars Premium', href: '/premium', isPremium: true },
  ];

  const bottomNavItems: NavItem[] = [
    { icon: Moon, label: 'Тёмный режим' },
    { icon: Languages, label: 'Язык' },
    { icon: User, label: 'Мой профиль', href: '/profile' },
    { icon: MessageCircle, label: 'Чат', href: '/chat' },
  ];

  return (
    <aside
      className={cn(
        "lg:hidden flex h-screen w-72 flex-col border-r bg-background",
        className
      )}
    >
      {/* Logo Section */}
      <div className="flex items-center px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <span className="text-xl font-bold text-foreground">tmcars</span>
        </div>
      </div>

      {/* User Greeting */}
      <div className="px-6 pb-4">
        <p className="text-sm font-medium text-foreground">Войти в систему</p>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 px-3">
        {mainNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground',
                item.isActive
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground',
                item.isPremium &&
                  'bg-gradient-to-r from-amber-500/10 to-amber-600/10 text-amber-600 hover:from-amber-500/20 hover:to-amber-600/20 dark:from-amber-400/10 dark:to-amber-500/10 dark:text-amber-400'
              )}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.isPremium && (
                <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-600 dark:bg-amber-400/20 dark:text-amber-400">
                  PRO
                </span>
              )}
            </a>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="mx-6 my-2 h-px bg-border" />

      {/* Bottom Navigation */}
      <nav className="space-y-1 px-3 pb-4">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          if (item.label === 'Тёмный режим') {
            return (
              <button
                key={item.label}
                onClick={onThemeToggle}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                <span className="text-xs text-muted-foreground/70">
                  {isDarkMode ? 'Вкл' : 'Выкл'}
                </span>
              </button>
            );
          }
          if (item.label === 'Язык') {
            return (
              <button
                key={item.label}
                onClick={onLanguageToggle}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                <span className="text-xs text-muted-foreground/70">Рус</span>
              </button>
            );
          }
          return (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="mx-6 my-2 h-px bg-border" />

      {/* Footer Section */}
      <div className="space-y-3 px-6 pb-6 pt-2">
        <div className="flex flex-col gap-1">
          <a
            href="#"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            на сайт
          </a>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-3.5 w-3.5" />
            <span>на сайте почта</span>
          </div>
          <a
            href="mailto:mail@salgynyz.tm"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            mail@salgynyz.tm
          </a>
        </div>

        <div className="flex items-start gap-2 rounded-lg bg-muted/30 px-3 py-2.5">
          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            подтверждаю, что пользовательское и принимаю условия.
          </p>
        </div>

        {/* Logout Button */}
        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
          <LogOut className="h-4 w-4" />
          <span>Выйти</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;