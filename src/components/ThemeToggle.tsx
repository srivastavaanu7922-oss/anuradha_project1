import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const duration = 0.5;

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative h-10 w-10 rounded-3xl overflow-hidden flex items-center justify-center
        backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
        hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-shadow duration-300"
    >
      <span className="sr-only">{isDark ? 'Light mode' : 'Dark mode'}</span>
      <div className="relative w-5 h-5">
        {/* Sun: rotates and "sets" (moves down + fade) when switching to dark */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={false}
          animate={{
            y: isDark ? 12 : 0,
            opacity: isDark ? 0 : 1,
            rotate: isDark ? 90 : 0,
          }}
          transition={{ duration, ease: 'easeInOut' }}
        >
          <Sun className="w-5 h-5 text-amber-400" strokeWidth={2} />
        </motion.div>
        {/* Moon: "rises" (moves up from below) when switching to dark */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={false}
          animate={{
            y: isDark ? 0 : -12,
            opacity: isDark ? 1 : 0,
            rotate: isDark ? 0 : -90,
          }}
          transition={{ duration, ease: 'easeInOut' }}
        >
          <Moon className="w-5 h-5 text-slate-200" strokeWidth={2} />
        </motion.div>
      </div>
    </button>
  );
}
