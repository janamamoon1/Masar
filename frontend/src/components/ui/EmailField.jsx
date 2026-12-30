import { Mail } from 'lucide-react';

export default function EmailField({ id = 'email', label, placeholder, value, onChange, error, inputRef }) {
  const errorId = id + '-error';

  return (
    <div className="flex flex-col gap-1">
      <label className="text-label-lg text-ink" htmlFor={id}>{label}</label>
      <div className="relative flex items-center">
        <Mail aria-hidden="true" size={20} className="pointer-events-none absolute start-3 text-outline" />
        <input
          ref={inputRef}
          id={id}
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={'w-full min-h-12 rounded-md border bg-surface ps-10 pe-4 py-2 text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent ' + (error ? 'border-danger' : 'border-border')}
        />
      </div>
      {error && <span id={errorId} role="alert" className="text-label-sm text-danger">{error}</span>}
    </div>
  );
}
