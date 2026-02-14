import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import clsx from 'clsx';

type EventCardProps = {
  title: string;
  date: string;
  time: string;
  venue: string;
  capacity: number;
  registered: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  delay?: number;
};

export function EventCard({
  title,
  date,
  time,
  venue,
  capacity,
  registered,
  status,
  delay = 0,
}: EventCardProps) {
  const percent = capacity > 0 ? Math.min(100, (registered / capacity) * 100) : 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={clsx(
        'rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
        'p-6 shadow-soft dark:shadow-soft-dark',
        'hover:shadow-glow hover:border-neon-cyan/30 dark:hover:border-neon-cyan/30',
        'transition-[box-shadow,border-color] duration-300 flex flex-col gap-4'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        <span
          className={clsx(
            'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium',
            status === 'upcoming' &&
              'bg-amber-500/20 text-amber-600 dark:text-amber-400 animate-pulse',
            status === 'ongoing' && 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400',
            status === 'completed' && 'bg-gray-500/20 text-gray-600 dark:text-gray-400'
          )}
        >
          {status === 'upcoming' && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
          )}
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
        <span className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-neon-cyan" />
          {date} · {time}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-neon-purple" />
          {venue}
        </span>
      </div>
      <div>
        <div className="flex justify-between text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
          <span>Capacity</span>
          <span>
            {registered}/{capacity}
          </span>
        </div>
        <motion.div
          className="h-2 rounded-full bg-white/20 dark:bg-black/20 overflow-hidden"
          initial={false}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.8, delay: delay + 0.2 }}
          />
        </motion.div>
      </div>
    </motion.article>
  );
}
