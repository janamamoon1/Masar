export default function Card({ children, className = '', ...props }) {
  return (
    <div className={'w-full rounded-xl border border-border bg-surface p-6 shadow-card md:p-8 flex flex-col gap-6 ' + className} {...props}>
      {children}
    </div>
  );
}
