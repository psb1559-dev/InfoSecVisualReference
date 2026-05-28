import { useState } from 'react';
import { SimulationLayout } from './SimulationLayout';
import type { SubjectColor } from '../../types/simulation';

export type Color = 'blue' | 'green' | 'orange' | 'purple' | 'yellow' | 'red' | 'cyan' | 'pink' | 'slate';

export type VisualItem =
  | { kind: 'table'; head?: string[]; rows: string[][]; caption?: string }
  | { kind: 'cards'; items: { icon?: string; title: string; body: string; color?: Color }[]; cols?: 2 | 3 }
  | { kind: 'flow'; nodes: { label: string; desc?: string }[]; dir?: 'h' | 'v' }
  | { kind: 'compare'; left: { title: string; color?: Color; items: string[] }; right: { title: string; color?: Color; items: string[] } }
  | { kind: 'alert'; text: string; type?: 'info' | 'warn' | 'danger' | 'ok' }
  | { kind: 'list'; title?: string; items: (string | { text: string; sub?: string })[] }
  | { kind: 'matrix'; headers: string[]; rows: { label: string; values: (boolean | string)[] }[] }
  | { kind: 'kv'; rows: [string, string][]; title?: string }
  | { kind: 'beforeafter'; before: { title: string; items: string[] }; after: { title: string; items: string[] } };

export type TopicStep = {
  title: string;
  description: string;
  visual: VisualItem[];
};

export type TopicConfig = {
  title: string;
  subject: string;
  subjectColor: SubjectColor;
  concept: string;
  steps: TopicStep[];
  examPoints: string[];
  summaryNote?: React.ReactNode;
};

const colorClasses: Record<Color, { bg: string; border: string; text: string; badge: string }> = {
  blue:   { bg: 'bg-blue-500/10',   border: 'border-blue-500/30',   text: 'text-blue-300',   badge: 'bg-blue-500/20 text-blue-300' },
  green:  { bg: 'bg-green-500/10',  border: 'border-green-500/30',  text: 'text-green-300',  badge: 'bg-green-500/20 text-green-300' },
  orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-300', badge: 'bg-orange-500/20 text-orange-300' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-300', badge: 'bg-purple-500/20 text-purple-300' },
  yellow: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-300', badge: 'bg-yellow-500/20 text-yellow-300' },
  red:    { bg: 'bg-red-500/10',    border: 'border-red-500/30',    text: 'text-red-300',    badge: 'bg-red-500/20 text-red-300' },
  cyan:   { bg: 'bg-cyan-500/10',   border: 'border-cyan-500/30',   text: 'text-cyan-300',   badge: 'bg-cyan-500/20 text-cyan-300' },
  pink:   { bg: 'bg-pink-500/10',   border: 'border-pink-500/30',   text: 'text-pink-300',   badge: 'bg-pink-500/20 text-pink-300' },
  slate:  { bg: 'bg-slate-800',     border: 'border-slate-700',     text: 'text-slate-300',  badge: 'bg-slate-700 text-slate-300' },
};

const alertStyles: Record<string, string> = {
  info:   'border-blue-500/40 bg-blue-500/5 text-blue-300',
  warn:   'border-yellow-500/40 bg-yellow-500/5 text-yellow-300',
  danger: 'border-red-500/40 bg-red-500/5 text-red-300',
  ok:     'border-green-500/40 bg-green-500/5 text-green-300',
};

const alertIcons: Record<string, string> = {
  info: 'ℹ️', warn: '⚠️', danger: '🚨', ok: '✅',
};

function VisualBlock({ item }: { item: VisualItem }) {
  if (item.kind === 'alert') {
    const style = alertStyles[item.type ?? 'info'];
    const icon = alertIcons[item.type ?? 'info'];
    return (
      <div className={`rounded-lg border px-3 py-2.5 text-xs leading-relaxed flex gap-2 items-start ${style}`}>
        <span className="flex-shrink-0">{icon}</span>
        <span>{item.text}</span>
      </div>
    );
  }

  if (item.kind === 'table') {
    return (
      <div className="overflow-x-auto">
        {item.caption && <p className="text-xs text-slate-500 mb-1.5">{item.caption}</p>}
        <table className="w-full text-xs border-collapse">
          {item.head && (
            <thead>
              <tr className="border-b border-slate-700">
                {item.head.map((h, i) => (
                  <th key={i} className="text-left py-2 px-3 text-slate-300 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {item.rows.map((row, ri) => (
              <tr key={ri} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/50">
                {row.map((cell, ci) => (
                  <td key={ci} className={`py-2 px-3 ${ci === 0 ? 'text-slate-200 font-medium' : 'text-slate-300'}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (item.kind === 'cards') {
    const cols = item.cols ?? 2;
    const gridClass = cols === 3 ? 'grid-cols-3' : 'grid-cols-2';
    return (
      <div className={`grid ${gridClass} gap-2`}>
        {item.items.map((card, i) => {
          const c = colorClasses[card.color ?? 'slate'];
          return (
            <div key={i} className={`rounded-lg border p-3 ${c.bg} ${c.border}`}>
              {card.icon && <div className="text-xl mb-1">{card.icon}</div>}
              <p className={`text-xs font-bold mb-1 ${c.text}`}>{card.title}</p>
              <p className="text-xs text-slate-300 leading-relaxed">{card.body}</p>
            </div>
          );
        })}
      </div>
    );
  }

  if (item.kind === 'flow') {
    const isH = item.dir !== 'v';
    return (
      <div className={`flex ${isH ? 'flex-row items-center' : 'flex-col items-start'} gap-1.5 flex-wrap`}>
        {item.nodes.map((node, i) => (
          <div key={i} className={`flex ${isH ? 'flex-row items-center' : 'flex-col items-start'} gap-1.5`}>
            <div className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 min-w-[110px]">
              <p className="text-xs font-semibold text-white text-center">{node.label}</p>
              {node.desc && <p className="text-xs text-slate-400 mt-0.5 text-center">{node.desc}</p>}
            </div>
            {i < item.nodes.length - 1 && (
              <span className="text-slate-500 text-base flex-shrink-0">
                {isH ? '→' : '↓'}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (item.kind === 'compare') {
    const lc = colorClasses[item.left.color ?? 'blue'];
    const rc = colorClasses[item.right.color ?? 'green'];
    return (
      <div className="grid grid-cols-2 gap-2">
        <div className={`rounded-lg border p-3 ${lc.bg} ${lc.border}`}>
          <p className={`text-xs font-bold mb-2 ${lc.text}`}>{item.left.title}</p>
          <ul className="space-y-1.5">
            {item.left.items.map((it, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-slate-200">
                <span className={`flex-shrink-0 ${lc.text}`}>▸</span>
                {it}
              </li>
            ))}
          </ul>
        </div>
        <div className={`rounded-lg border p-3 ${rc.bg} ${rc.border}`}>
          <p className={`text-xs font-bold mb-2 ${rc.text}`}>{item.right.title}</p>
          <ul className="space-y-1.5">
            {item.right.items.map((it, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-slate-200">
                <span className={`flex-shrink-0 ${rc.text}`}>▸</span>
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (item.kind === 'list') {
    return (
      <div>
        {item.title && (
          <p className="text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wide">{item.title}</p>
        )}
        <ul className="space-y-1.5">
          {item.items.map((it, i) => {
            const text = typeof it === 'string' ? it : it.text;
            const sub = typeof it === 'object' ? it.sub : undefined;
            return (
              <li key={i} className="flex items-start gap-2">
                <span className="text-slate-500 flex-shrink-0 text-xs mt-0.5">▸</span>
                <span className="text-xs text-slate-200 leading-relaxed">
                  {text}
                  {sub && <span className="block text-xs text-slate-500 mt-0.5">{sub}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (item.kind === 'matrix') {
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-2 px-2.5 text-slate-500 font-medium"></th>
              {item.headers.map((h, i) => (
                <th key={i} className="text-center py-2 px-2.5 text-slate-300 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {item.rows.map((row, ri) => (
              <tr key={ri} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/50">
                <td className="py-2 px-2.5 text-slate-200 font-medium">{row.label}</td>
                {row.values.map((val, vi) => (
                  <td key={vi} className="py-2 px-2.5 text-center">
                    {typeof val === 'boolean' ? (
                      val ? <span className="text-green-400">✓</span> : <span className="text-red-400">✗</span>
                    ) : (
                      <span className="text-slate-300">{val}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (item.kind === 'kv') {
    return (
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 overflow-hidden">
        {item.title && (
          <div className="px-3 py-2 border-b border-slate-700 bg-slate-900/50">
            <p className="text-xs font-semibold text-slate-300">{item.title}</p>
          </div>
        )}
        <table className="w-full text-xs">
          <tbody>
            {item.rows.map(([k, v], i) => (
              <tr key={i} className="border-b border-slate-700/50 last:border-0">
                <td className="py-2 px-3 text-slate-400 font-medium whitespace-nowrap w-1/3">{k}</td>
                <td className="py-2 px-3 text-slate-200">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (item.kind === 'beforeafter') {
    return (
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-3">
          <p className="text-xs font-bold text-red-400 mb-2">{item.before.title}</p>
          <ul className="space-y-1.5">
            {item.before.items.map((it, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-slate-200">
                <span className="text-red-500 flex-shrink-0">✗</span>
                {it}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-green-500/30 bg-green-500/5 p-3">
          <p className="text-xs font-bold text-green-400 mb-2">{item.after.title}</p>
          <ul className="space-y-1.5">
            {item.after.items.map((it, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-slate-200">
                <span className="text-green-500 flex-shrink-0">✓</span>
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return null;
}

export function TopicPage({ config }: { config: TopicConfig }) {
  const [step, setStep] = useState(0);
  const current = config.steps[step];

  return (
    <SimulationLayout
      title={config.title}
      subject={config.subject}
      subjectColor={config.subjectColor}
      concept={config.concept}
      steps={config.steps}
      currentStep={step}
      onStep={setStep}
      examPoints={config.examPoints}
      summaryNote={config.summaryNote}
    >
      <div className="space-y-3">
        {current.visual.map((item, i) => (
          <VisualBlock key={i} item={item} />
        ))}
      </div>
    </SimulationLayout>
  );
}
