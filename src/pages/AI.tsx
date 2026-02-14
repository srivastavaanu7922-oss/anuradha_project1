import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { FloatingChatbot } from '../components/FloatingChatbot';

export function AI() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          AI Recommendations
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Get personalized society and event suggestions powered by AI.
        </p>
      </div>

      <GlassCard className="p-8 md:p-12 relative overflow-hidden" delay={0.1}>
        {/* Sparkle animation */}
        <motion.div
          className="absolute top-8 right-8 opacity-60"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Sparkles className="w-12 h-12 text-neon-cyan" />
        </motion.div>
        <motion.div
          className="absolute bottom-12 left-12 opacity-40"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Sparkles className="w-8 h-8 text-neon-purple" />
        </motion.div>

        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-2xl p-3 bg-neon-cyan/20 dark:bg-neon-cyan/20 border border-neon-cyan/30">
              <Sparkles className="w-8 h-8 text-neon-cyan" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Your recommendations
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Based on your interests and activity
              </p>
            </div>
          </div>

          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Based on your participation in Tech Society and interest in coding, we recommend:
          </p>

          <ul className="space-y-4">
            {[
              'Join the next Hack Night (Feb 15) — matches your tech focus',
              'Try Cultural Society’s Drama Workshop — you attended 2 cultural events',
              'Sports Society’s Cricket match has open slots — good for networking',
            ].map((text, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 dark:bg-black/5 border border-white/10 dark:border-white/10"
              >
                <span className="w-2 h-2 rounded-full bg-neon-cyan mt-1.5 shrink-0" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{text}</span>
              </motion.li>
            ))}
          </ul>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 px-6 py-3 rounded-2xl font-medium
              bg-gradient-to-r from-neon-cyan to-neon-purple text-white
              hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-neon-cyan/50
              transition-shadow duration-300"
          >
            Refresh recommendations
          </motion.button>
        </div>
      </GlassCard>

      <FloatingChatbot />
    </motion.div>
  );
}
