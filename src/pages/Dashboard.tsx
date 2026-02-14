import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { Users, Calendar, TrendingUp, Award } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { GlassCard } from '../components/GlassCard';

const lineData = [
  { name: 'Mon', events: 4, members: 12 },
  { name: 'Tue', events: 6, members: 18 },
  { name: 'Wed', events: 8, members: 22 },
  { name: 'Thu', events: 5, members: 15 },
  { name: 'Fri', events: 10, members: 28 },
  { name: 'Sat', events: 7, members: 20 },
  { name: 'Sun', events: 3, members: 10 },
];

const pieData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 28, color: '#a855f7' },
  { name: 'Sports', value: 22, color: '#22c55e' },
  { name: 'Literary', value: 15, color: '#f59e0b' },
];

const recentActivity = [
  { id: '1', text: 'Tech Society added new event "Hack Night"', time: '2m ago' },
  { id: '2', text: 'You joined Cultural Society', time: '1h ago' },
  { id: '3', text: 'Sports Day registration opened', time: '3h ago' },
  { id: '4', text: 'Literary Society meeting at 5 PM', time: '5h ago' },
];

const upcomingEvents = [
  { id: '1', title: 'Hack Night', society: 'Tech', date: 'Tomorrow, 6 PM' },
  { id: '2', title: 'Drama Rehearsal', society: 'Cultural', date: 'Feb 16, 4 PM' },
  { id: '3', title: 'Cricket Match', society: 'Sports', date: 'Feb 18, 9 AM' },
];

export function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Welcome back! Here’s what’s happening across societies.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Societies"
          value={12}
          icon={Users}
          trend="up"
          trendValue="+2 this month"
          delay={0}
        />
        <StatCard
          title="Events This Week"
          value={24}
          icon={Calendar}
          trend="up"
          trendValue="+8 from last week"
          delay={0.05}
        />
        <StatCard
          title="Active Members"
          value={486}
          icon={TrendingUp}
          trend="up"
          trendValue="+12% growth"
          delay={0.1}
        />
        <StatCard
          title="Your Societies"
          value={3}
          icon={Award}
          delay={0.15}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6" delay={0.2}>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Activity Overview
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-white/10" />
                <XAxis dataKey="name" className="text-xs" stroke="currentColor" />
                <YAxis className="text-xs" stroke="currentColor" />
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.2)',
                    backdropFilter: 'blur(12px)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="events"
                  stroke="#00f5ff"
                  strokeWidth={2}
                  dot={{ fill: '#00f5ff' }}
                />
                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="#a855f7"
                  strokeWidth={2}
                  dot={{ fill: '#a855f7' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6" delay={0.25}>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Society Distribution
          </h2>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name} ${value}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.2)',
                    backdropFilter: 'blur(12px)',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6" delay={0.3}>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <ul className="space-y-3">
            {recentActivity.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-2xl hover:bg-white/5 dark:hover:bg-black/5"
              >
                <span className="w-2 h-2 rounded-full bg-neon-cyan mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{item.text}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.time}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="p-6" delay={0.35}>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Events
          </h2>
          <ul className="space-y-3">
            {upcomingEvents.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 dark:hover:bg-black/5"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.society} · {item.date}
                  </p>
                </div>
                <span className="text-xs font-medium text-neon-cyan">View</span>
              </motion.li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </motion.div>
  );
}
