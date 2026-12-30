import { Link } from 'react-router-dom';

const base = 'inline-flex items-center justify-center gap-2 rounded-full font-semibold text-label-lg transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2';
const variants = {
  primary: 'min-h-12 px-6 py-2 bg-primary text-primary-foreground hover:bg-accent disabled:opacity-60 disabled:cursor-not-allowed',
  secondary: 'min-h-10 px-4 py-1 bg-surface text-primary border border-border shadow-sm hover:border-accent hover:bg-accent-soft',
};

export default function Button({ children, variant = 'primary', to, type = 'button', className = '', ...props }) {
  const classes = [base, variants[variant], className].join(' ');
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>;
  return <button type={type} className={classes} {...props}>{children}</button>;
}
