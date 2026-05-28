export function NoteSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3.5">
      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 border-b border-white/[0.05] pb-1">{title}</p>
      {children}
    </div>
  );
}

export function NoteList({ items }: { items: (string | { text: string; sub?: string })[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item, i) => {
        const text = typeof item === 'string' ? item : item.text;
        const sub = typeof item === 'object' ? item.sub : undefined;
        return (
          <li key={i} className="flex items-start gap-1.5">
            <span className="text-slate-600 mt-0.5 flex-shrink-0 text-xs">▸</span>
            <span className="text-xs text-slate-300 leading-snug">
              {text}
              {sub && <span className="block text-xs text-slate-500 mt-0.5">{sub}</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function NoteTable({ rows }: { rows: [string, string][] }) {
  return (
    <table className="w-full text-xs">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k} className="border-b border-slate-800/60 last:border-0">
            <td className="py-1 pr-2 text-slate-500 font-medium whitespace-nowrap">{k}</td>
            <td className="py-1 text-slate-300">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function NoteTag({ label, color = 'slate' }: { label: string; color?: 'blue' | 'green' | 'purple' | 'orange' | 'yellow' | 'red' | 'cyan' | 'slate' }) {
  const colors = {
    blue:   'bg-blue-500/15 text-blue-300 border-blue-500/25',
    green:  'bg-green-500/15 text-green-300 border-green-500/25',
    purple: 'bg-purple-500/15 text-purple-300 border-purple-500/25',
    orange: 'bg-orange-500/15 text-orange-300 border-orange-500/25',
    yellow: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/25',
    red:    'bg-red-500/15 text-red-300 border-red-500/25',
    cyan:   'bg-cyan-500/15 text-cyan-300 border-cyan-500/25',
    slate:  'bg-slate-700 text-slate-300 border-slate-600',
  };
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded text-xs border mr-1 mb-1 ${colors[color]}`}>
      {label}
    </span>
  );
}

export function NoteAlert({ text, type = 'info' }: { text: string; type?: 'info' | 'warn' | 'danger' | 'success' }) {
  const styles = {
    info:    'border-blue-500/30 bg-blue-500/5 text-blue-300',
    warn:    'border-yellow-500/30 bg-yellow-500/5 text-yellow-300',
    danger:  'border-red-500/30 bg-red-500/5 text-red-300',
    success: 'border-green-500/30 bg-green-500/5 text-green-300',
  };
  return (
    <div className={`rounded-lg border px-3 py-2 text-sm leading-relaxed ${styles[type]}`}>
      {text}
    </div>
  );
}
