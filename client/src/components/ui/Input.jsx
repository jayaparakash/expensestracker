// Shared field styles, also used by Select and the textarea in the transaction form
export const fieldClass = (hasError) =>
  `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 dark:bg-slate-900 dark:text-slate-100 ${
    hasError
      ? 'border-rose-400 focus:ring-rose-500/30'
      : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-700'
  }`;

// Label + input + error message, wired together for screen readers
const Input = ({ label, id, error, icon: Icon, className = '', ...props }) => (
  <div className={className}>
    {label && (
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
    )}
    <div className="relative">
      {Icon && (
        <Icon
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
      )}
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldClass(error)} ${Icon ? 'pl-9' : ''}`}
        {...props}
      />
    </div>
    {error && (
      <p id={`${id}-error`} className="mt-1 text-xs text-rose-600 dark:text-rose-400">
        {error}
      </p>
    )}
  </div>
);

export default Input;
