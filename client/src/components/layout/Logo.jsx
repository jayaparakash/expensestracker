import { FiDollarSign } from 'react-icons/fi';

const Logo = () => (
  <div className="flex items-center gap-2.5">
    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/30">
      <FiDollarSign className="h-5 w-5" aria-hidden="true" />
    </div>
    <span className="text-lg font-bold tracking-tight">Spendwise</span>
  </div>
);

export default Logo;
