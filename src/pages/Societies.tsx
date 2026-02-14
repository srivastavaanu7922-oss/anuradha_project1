import { motion } from 'framer-motion';
import { Palette, Code, BookOpen, Dumbbell, Music } from 'lucide-react';
import { SocietyCard } from '../components/SocietyCard';

const societies = [
  {
    id: '1',
    title: 'Tech Society',
    description: 'Coding workshops, hackathons, and tech talks. Build projects and network with developers.',
    members: 120,
    events: 8,
    icon: <Code className="w-6 h-6 text-neon-cyan" />,
  },
  {
    id: '2',
    title: 'Cultural Society',
    description: 'Drama, dance, music and cultural events. Celebrate diversity and perform on stage.',
    members: 85,
    events: 12,
    icon: <Palette className="w-6 h-6 text-neon-purple" />,
  },
  {
    id: '3',
    title: 'Literary Society',
    description: 'Poetry slams, book clubs, and creative writing. Share your words with the community.',
    members: 64,
    events: 6,
    icon: <BookOpen className="w-6 h-6 text-amber-500" />,
  },
  {
    id: '4',
    title: 'Sports Society',
    description: 'Cricket, football, basketball and more. Stay fit and compete in inter-college events.',
    members: 150,
    events: 15,
    icon: <Dumbbell className="w-6 h-6 text-emerald-500" />,
  },
  {
    id: '5',
    title: 'Music Club',
    description: 'Bands, solo acts, and open mics. Learn instruments and perform at college fests.',
    members: 72,
    events: 10,
    icon: <Music className="w-6 h-6 text-rose-500" />,
  },
];

export function Societies() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Societies</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Explore and join college societies. Hover cards for 3D tilt.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {societies.map((s, i) => (
          <SocietyCard
            key={s.id}
            title={s.title}
            description={s.description}
            members={s.members}
            events={s.events}
            icon={s.icon}
            delay={i * 0.06}
          />
        ))}
      </div>
    </motion.div>
  );
}
