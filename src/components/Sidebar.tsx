import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import clsx from 'clsx';
import { useLayout } from '../context/LayoutContext';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/societies', icon: Users, label: 'Societies' },
  { to: '/events', icon: Calendar, label: 'Events' },
  { to: '/ai', icon: Sparkles, label: 'AI Recommendations' },
];

export function Sidebar() {
  const { sidebarCollapsed: collapsed, toggleSidebar: setCollapsed } = useLayout();

  return (
    <>
      {/* Desktop sidebar - hidden on mobile */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden md:flex flex-col fixed left-0 top-0 h-screen z-40
          rounded-3xl m-2 w-[260px]
          backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
          shadow-soft dark:shadow-soft-dark overflow-hidden"
      >
        <div className="p-4 flex items-center justify-between min-h-[56px]">
          <AnimatePresence mode="wait">
            {!collapsed ? (
              <motion.span
                key="logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-bold text-lg text-gray-900 dark:text-white truncate"
              >
                SocietyHub
              </motion.span>
            ) : (
              <motion.span
                key="logo-icon"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-bold text-lg text-neon-cyan"
              >
                S
              </motion.span>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setCollapsed()}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-2 rounded-2xl hover:bg-white/10 dark:hover:bg-white/10 transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            )}
          </button>
        </div>
        <nav className="flex-1 p-2 flex flex-col gap-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200',
                  isActive
                    ? 'bg-neon-cyan/20 dark:bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white'
                )
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <AnimatePresence mode="wait">
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.2 }}
                    className="font-medium truncate overflow-hidden whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
          ))}
        </nav>
      </motion.aside>

      {/* Mobile bottom nav */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-2
          backdrop-blur-xl bg-white/10 dark:bg-black/10 border-t border-white/20 dark:border-white/10
          safe-area-inset-bottom"
      >
        <div className="flex items-center justify-around gap-1 rounded-3xl py-2">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  'flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all duration-200 min-w-[64px]',
                  isActive
                    ? 'text-neon-cyan bg-neon-cyan/10'
                    : 'text-gray-600 dark:text-gray-400'
                )
              }
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-medium truncate max-w-full">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
