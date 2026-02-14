import { useState } from 'react';
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import clsx from 'clsx';
import { ThemeToggle } from './ThemeToggle';
import { useLayout } from '../context/LayoutContext';

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications] = useState(3);
  const { sidebarWidth, isDesktop } = useLayout();

  return (
    <header
      className="sticky top-0 z-30 h-16 flex items-center gap-4 px-4 md:px-6
        backdrop-blur-xl bg-white/10 dark:bg-black/10 border-b border-white/20 dark:border-white/10
        transition-[margin-left] duration-300"
      style={{ marginLeft: isDesktop ? sidebarWidth : 0 }}
    >
      <div className="flex-1 flex items-center gap-4">
        <button
          type="button"
          aria-label="Menu"
          className="md:hidden p-2 rounded-2xl hover:bg-white/10 dark:hover:bg-white/10"
        >
          <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div
          className={clsx(
            'flex-1 max-w-xl transition-all duration-300',
            searchOpen ? 'opacity-100' : 'opacity-90'
          )}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="search"
              placeholder="Search societies, events..."
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setSearchOpen(false)}
              className="w-full pl-12 pr-4 py-2.5 rounded-2xl
                bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
                text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 focus:border-neon-cyan/30
                transition-shadow duration-200"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2.5 rounded-2xl
            backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
            hover:shadow-glow transition-shadow duration-300"
        >
          <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          {notifications > 0 && (
            <span className="absolute top-1.5 right-1.5 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-neon-cyan text-[10px] font-bold text-white items-center justify-center">
                {notifications}
              </span>
            </span>
          )}
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((o) => !o)}
            className="flex items-center gap-2 pl-2 pr-3 py-2 rounded-2xl
              backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
              hover:shadow-glow transition-shadow duration-300"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white font-semibold text-sm">
              A
            </div>
            <span className="hidden sm:inline text-sm font-medium text-gray-700 dark:text-gray-300">
              Alex
            </span>
            <ChevronDown
              className={clsx(
                'w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform',
                profileOpen && 'rotate-180'
              )}
            />
          </button>
          {profileOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                aria-hidden
                onClick={() => setProfileOpen(false)}
              />
              <div
                className="absolute right-0 top-full mt-2 py-2 w-48 rounded-2xl
                  backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
                  shadow-soft dark:shadow-soft-dark z-20"
              >
                <div className="px-4 py-2 border-b border-white/10">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Alex Student</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">alex@college.edu</p>
                </div>
                <button
                  type="button"
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-white/10"
                >
                  Profile
                </button>
                <button
                  type="button"
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-white/10"
                >
                  Settings
                </button>
                <button
                  type="button"
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-white/10"
                >
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
