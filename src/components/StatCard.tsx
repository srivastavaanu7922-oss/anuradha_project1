import { motion, useSpring, useMotionValueEvent } from 'framer-motion';
import { useEffect, useState } from 'react';
import { type LucideIcon } from 'lucide-react';
import clsx from 'clsx';

type StatCardProps = {
  title: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  delay?: number;
  className?: string;
};

export function StatCard({
  title,
  value,
  suffix = '',
  icon: Icon,
  trend,
  trendValue,
  delay = 0,
  className,
}: StatCardProps) {
  const spring = useSpring(0, { stiffness: 50, damping: 25 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useMotionValueEvent(spring, 'change', (v) => setDisplayValue(v));

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.03, y: -4 }}
      className={clsx(
        'rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
        'p-6 shadow-soft dark:shadow-soft-dark hover:shadow-card-hover',
        'transition-shadow duration-300',
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {Math.round(displayValue)}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{suffix}</span>
          </p>
          {trendValue && (
            <p
              className={clsx(
                'mt-1 text-xs font-medium',
                trend === 'up' && 'text-emerald-500',
                trend === 'down' && 'text-red-500',
                trend === 'neutral' && 'text-gray-500 dark:text-gray-400'
              )}
            >
              {trendValue}
            </p>
          )}
        </div>
        <div className="rounded-2xl p-2 bg-neon-cyan/10 dark:bg-neon-cyan/10 border border-neon-cyan/20">
          <Icon className="w-6 h-6 text-neon-cyan" />
        </div>
      </div>
    </motion.div>
  );
}
