import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import clsx from 'clsx';

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
};

export function GlassCard({
  children,
  className,
  hover = true,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={
        hover
          ? {
              scale: 1.03,
              y: -4,
              transition: { duration: 0.2 },
            }
          : undefined
      }
      className={clsx(
        'rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
        'shadow-soft dark:shadow-soft-dark',
        hover && 'hover:shadow-card-hover hover:border-neon-cyan/30 dark:hover:border-neon-cyan/30',
        'transition-shadow duration-300',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
