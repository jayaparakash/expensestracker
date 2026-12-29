import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

// Shell for all logged-in pages: sidebar + navbar + animated content area
const AppLayout = () => {
  const location = useLocation();
  // useOutlet() lets AnimatePresence keep the old page mounted while it animates out
  const outlet = useOutlet();

  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="md:pl-64">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 pb-28 pt-6 sm:px-6 md:pb-10 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <BottomNav />
    </div>
  );
};

export default AppLayout;
