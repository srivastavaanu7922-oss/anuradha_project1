import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export function FloatingChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        type="button"
        aria-label="Open AI chat"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-24 md:bottom-8 right-6 z-50 w-14 h-14 rounded-full
          flex items-center justify-center
          bg-gradient-to-br from-neon-cyan to-neon-purple text-white
          shadow-glow focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
        initial={false}
        animate={
          open
            ? {}
            : {
                y: [0, -8, 0],
                transition: {
                  y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                },
              }
        }
      >
        {/* Outer ring pulse */}
        {!open && (
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-neon-cyan/50"
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <MessageCircle className="w-6 h-6 relative z-10" />
      </motion.button>

      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed bottom-36 md:bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-md
            rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10
            border border-white/20 dark:border-white/10 shadow-soft dark:shadow-soft-dark
            overflow-hidden"
        >
          <div className="p-4 border-b border-white/10 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-neon-cyan/20 flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-neon-cyan" />
            </div>
            <span className="font-semibold text-gray-900 dark:text-white">AI Assistant</span>
          </div>
          <div className="p-4 h-64 overflow-y-auto">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Ask me about societies, events, or get personalized recommendations.
            </p>
          </div>
          <div className="p-4 border-t border-white/10">
            <input
              type="text"
              placeholder="Type your question..."
              className="w-full px-4 py-3 rounded-2xl bg-white/10 dark:bg-black/10 border border-white/20
                text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
            />
          </div>
        </motion.div>
      )}
    </>
  );
}
