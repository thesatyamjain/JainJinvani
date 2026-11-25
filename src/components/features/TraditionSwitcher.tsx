import React from 'react';
import { useTradition } from '../../hooks/useTradition';
import type { JainTradition } from '../../types';

interface TraditionSwitcherProps {
  compact?: boolean;
  className?: string;
}

const OPTIONS: { id: JainTradition; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'सभी (दोनों)', shortLabel: 'दोनों' },
  { id: 'digambar', label: 'दिगंबर', shortLabel: 'दिगंबर' },
  { id: 'shwetambar', label: 'श्वेतांबर', shortLabel: 'श्वेतांबर' },
];

export const TraditionSwitcher: React.FC<TraditionSwitcherProps> = ({
  compact = false,
  className = '',
}) => {
  const { tradition, setTradition } = useTradition();

  return (
    <div
      role="group"
      aria-label="जैन संप्रदाय चयन (Tradition Selector)"
      className={`tradition-switcher inline-flex items-center gap-1 p-1 rounded-2xl bg-stone-200/80 dark:bg-white/10 border border-stone-300/80 dark:border-white/15 backdrop-blur-md shadow-xs ${className}`}
    >
      {OPTIONS.map((opt) => {
        const active = tradition === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => setTradition(opt.id)}
            className={`tradition-switch-btn ${
              active ? 'tradition-switch-btn-active' : ''
            } ${
              compact ? 'px-2.5 py-1.5 text-[11px] sm:text-xs' : 'px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm'
            } min-h-[36px] rounded-xl font-gotu font-bold transition-colors duration-200 cursor-pointer select-none whitespace-nowrap ${
              active
                ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white dark:from-amber-500 dark:to-amber-600 dark:text-slate-950 shadow-sm'
                : 'text-stone-800 dark:text-slate-200 hover:bg-stone-300/60 dark:hover:bg-white/10'
            }`}
          >
            {compact ? opt.shortLabel : opt.label}
          </button>
        );
      })}
    </div>
  );
};

export const TraditionBadge: React.FC<{ tradition: 'digambar' | 'shwetambar' | 'common' }> = ({
  tradition,
}) => {
  if (tradition === 'shwetambar') {
    return (
      <span className="text-[9px] sm:text-[10px] font-gotu font-bold px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-900 dark:text-sky-200 border border-sky-600/30 dark:border-sky-400/30 shrink-0">
        श्वेतांबर
      </span>
    );
  }
  if (tradition === 'digambar') {
    return (
      <span className="text-[9px] sm:text-[10px] font-gotu font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-900 dark:text-amber-200 border border-amber-600/30 dark:border-amber-400/30 shrink-0">
        दिगंबर
      </span>
    );
  }
  return (
    <span className="text-[9px] sm:text-[10px] font-gotu font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 border border-emerald-600/30 dark:border-emerald-400/30 shrink-0">
      सर्वमान्य
    </span>
  );
};
