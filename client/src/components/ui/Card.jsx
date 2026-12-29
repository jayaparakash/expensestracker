import { motion } from 'framer-motion';

// Rounded, softly shadowed surface. `hover` adds a small lift animation.
const Card = ({ children, className = '', hover = false, ...props }) => (
  <motion.div
    whileHover={hover ? { y: -3 } : undefined}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    className={`rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none ${className}`}
    {...props}
  >
    {children}
  </motion.div>
);

export default Card;
