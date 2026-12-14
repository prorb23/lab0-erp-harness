import { CheckCircle2, Clock, ShieldAlert, Zap } from 'lucide-react';
import type { HarnessSummary } from '../engine/types';

interface Lab0KpiStripProps {
  summary: HarnessSummary;
}

export function Lab0KpiStrip({ summary }: Lab0KpiStripProps) {
  const cards = [
    {
      label: 'Trajectory Success',
      value: `${summary.taskSuccessRatePct.toFixed(1)}%`,
      sub: 'Verified in ERP sandbox',
      icon: CheckCircle2,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'Rollback Risk',
      value: `${summary.rollbackRiskPct.toFixed(2)}%`,
      sub: 'Target <= 2.50% prod apply',
      icon: ShieldAlert,
      accent: summary.rollbackRiskPct <= 2.5 ? 'text-emerald-500' : 'text-amber-500',
    },
    {
      label: 'Projected Go-Live',
      value: `${summary.goLiveDays.toFixed(1)} days`,
      sub: 'End-to-end implementation',
      icon: Clock,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'FDE Hours Saved',
      value: `${summary.fdeHoursSavedPerSprint} hrs`,
      sub: 'Per implementation sprint',
      icon: Zap,
      accent: 'text-emerald-500',
    },
  ];

  return (
    <section aria-label="Harness KPIs" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4 transition-colors hover:border-[#CCCCCC] dark:hover:border-[#333333]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#666666] dark:text-[#888888]">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.accent}`} />
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#171717] dark:text-[#EDEDED]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {card.sub}
            </div>
          </div>
        );
      })}
    </section>
  );
}
