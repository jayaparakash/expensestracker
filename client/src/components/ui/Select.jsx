import { fieldClass } from './Input';

// options: array of strings or { value, label }
const Select = ({ label, id, error, options, placeholder, className = '', ...props }) => (
  <div className={className}>
    {label && (
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
    )}
    <select
      id={id}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      className={`${fieldClass(error)} cursor-pointer`}
      {...props}
    >
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((opt) => {
        const { value, label: text } = typeof opt === 'string' ? { value: opt, label: opt } : opt;
        return (
          <option key={value} value={value}>
            {text}
          </option>
        );
      })}
    </select>
    {error && (
      <p id={`${id}-error`} className="mt-1 text-xs text-rose-600 dark:text-rose-400">
        {error}
      </p>
    )}
  </div>
);

export default Select;
