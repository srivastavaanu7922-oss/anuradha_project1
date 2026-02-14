import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Suspense } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { useLayout } from '../context/LayoutContext';

export function MainLayout() {
  const { sidebarWidth, isDesktop } = useLayout();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-neon-cyan/5 dark:from-gray-950 dark:via-gray-900 dark:to-neon-purple/10 transition-colors duration-500">
      <Sidebar />
      <div
        className="transition-[margin-left] duration-300"
        style={{ marginLeft: isDesktop ? sidebarWidth : 0 }}
      >
        <Navbar />
        <main className="p-4 md:p-6 pb-24 md:pb-8">
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-[40vh]">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-10 h-10 rounded-full border-2 border-neon-cyan border-t-transparent"
                />
              </div>
            }
          >
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </Suspense>
        </main>
      </div>
    </div>
  );
}
