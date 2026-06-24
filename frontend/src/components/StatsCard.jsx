export default function StatsCard({ title, value, icon: Icon, colorClass = 'text-gold-400', children }) {
  return (
    <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-lg relative overflow-hidden transition hover:border-neutral-700">
      <p className="text-xs text-neutral-400 uppercase tracking-wider font-medium">{title}</p>
      {children ? (
        <div className="mt-2">{children}</div>
      ) : (
        <p className={`text-3xl font-bold mt-2 font-mono ${colorClass}`}>{value}</p>
      )}
      {Icon && <Icon className="absolute right-4 bottom-4 text-neutral-800/60 pointer-events-none" size={32} />}
    </div>
  );
}
