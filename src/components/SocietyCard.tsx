import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { type ReactNode } from 'react';
import clsx from 'clsx';

type SocietyCardProps = {
  title: string;
  description: string;
  members: number;
  events: number;
  icon?: ReactNode;
  className?: string;
  delay?: number;
};

export function SocietyCard({
  title,
  description,
  members,
  events,
  icon,
  className,
  delay = 0,
}: SocietyCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const transform = useMotionTemplate`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    const tiltX = (mouseY / (rect.height / 2)) * -8;
    const tiltY = (mouseX / (rect.width / 2)) * 8;
    rotateX.set(tiltX);
    rotateY.set(tiltY);
    x.set(mouseX * 0.02);
    y.set(mouseY * 0.02);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={clsx(
        'rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
        'p-6 shadow-soft dark:shadow-soft-dark cursor-pointer',
        'hover:shadow-glow-hover hover:border-neon-cyan/40 dark:hover:border-neon-cyan/40',
        'transition-[box-shadow,border-color] duration-300',
        'flex flex-col gap-4',
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="rounded-2xl p-3 bg-neon-cyan/10 dark:bg-neon-cyan/10 border border-neon-cyan/20">
          {icon ?? (
            <span className="text-xl font-bold text-neon-cyan">
              {title.slice(0, 1).toUpperCase()}
            </span>
          )}
        </div>
        <span className="text-xs font-medium px-3 py-1 rounded-full bg-neon-purple/20 text-neon-purple">
          Active
        </span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{description}</p>
      <div className="flex gap-4 mt-auto pt-2 text-sm text-gray-500 dark:text-gray-400">
        <span>{members} members</span>
        <span>{events} events</span>
      </div>
    </motion.div>
  );
}
