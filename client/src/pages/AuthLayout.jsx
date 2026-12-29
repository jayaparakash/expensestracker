import { motion } from 'framer-motion';
import { FiMoon, FiPieChart, FiShield, FiSun, FiTarget } from 'react-icons/fi';
import Logo from '../components/layout/Logo';
import { useTheme } from '../context/ThemeContext';

const FEATURES = [
  { icon: FiPieChart, text: 'See exactly where your money goes' },
  { icon: FiTarget, text: 'Set a monthly budget and stay on track' },
  { icon: FiShield, text: 'Your data is private to your account' },
];

// Split layout shared by Login and Register: brand panel on the left, form on the right
const AuthLayout = ({ title, subtitle, children }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-violet-400/20 blur-3xl" aria-hidden="true" />
        <div className="relative [&_span]:text-white">
          <Logo />
        </div>
        <div className="relative">
          <h2 className="text-4xl font-bold leading-tight">
            Take control of
            <br />
            your money.
          </h2>
          <ul className="mt-8 space-y-4">
            {FEATURES.map(({ icon: Icon, text }, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="flex items-center gap-3 text-indigo-100"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {text}
              </motion.li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-indigo-200">© {new Date().getFullYear()} Spendwise</p>
      </div>

      <div className="relative flex items-center justify-center px-4 py-12 sm:px-8">
        <button
          type="button"
          onClick={toggleTheme}
          className="absolute right-4 top-4 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-200/60 dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
