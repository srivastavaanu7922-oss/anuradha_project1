import { motion } from 'framer-motion';
import { EventCard } from '../components/EventCard';

const events = [
  {
    id: '1',
    title: 'Hack Night',
    date: 'Feb 15, 2025',
    time: '6:00 PM',
    venue: 'CS Block, Room 101',
    capacity: 50,
    registered: 42,
    status: 'upcoming' as const,
  },
  {
    id: '2',
    title: 'Drama Rehearsal',
    date: 'Feb 16, 2025',
    time: '4:00 PM',
    venue: 'Auditorium',
    capacity: 30,
    registered: 30,
    status: 'upcoming' as const,
  },
  {
    id: '3',
    title: 'Cricket Match',
    date: 'Feb 18, 2025',
    time: '9:00 AM',
    venue: 'College Ground',
    capacity: 22,
    registered: 18,
    status: 'upcoming' as const,
  },
  {
    id: '4',
    title: 'Tech Talk: AI in 2025',
    date: 'Feb 14, 2025',
    time: '3:00 PM',
    venue: 'Online',
    capacity: 100,
    registered: 100,
    status: 'completed' as const,
  },
  {
    id: '5',
    title: 'Open Mic Night',
    date: 'Feb 20, 2025',
    time: '7:00 PM',
    venue: 'Cafeteria',
    capacity: 80,
    registered: 56,
    status: 'upcoming' as const,
  },
];

export function Events() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Events</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Upcoming and past events. Capacity bars show registration progress.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {events.map((e, i) => (
          <EventCard
            key={e.id}
            title={e.title}
            date={e.date}
            time={e.time}
            venue={e.venue}
            capacity={e.capacity}
            registered={e.registered}
            status={e.status}
            delay={i * 0.05}
          />
        ))}
      </div>
    </motion.div>
  );
}
