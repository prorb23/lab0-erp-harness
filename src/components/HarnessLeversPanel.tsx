import { RotateCcw, Sliders } from 'lucide-react';
import type { HarnessLevers } from '../engine/types';

interface HarnessLeversPanelProps {
  levers: HarnessLevers;
  onChange: (next: HarnessLevers) => void;
  onReset: () => void;
}

export function HarnessLeversPanel({ levers, onChange, onReset }: HarnessLeversPanelProps) {
  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            Harness Verification Levers
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] dark:border-[#222222] px-2.5 py-1 text-xs font-medium text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="replay-runs" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Sandbox Replay Runs
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.sandboxReplayRuns}x runs
            </span>
          </div>
          <input
            id="replay-runs"
            type="range"
            min={1}
            max={10}
            step={1}
            value={levers.sandboxReplayRuns}
            onChange={(e) =>
              onChange({ ...levers, sandboxReplayRuns: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="schema-val" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Schema Validation Strictness
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.schemaValidationStrictnessPct}%
            </span>
          </div>
          <input
            id="schema-val"
            type="range"
            min={65}
            max={100}
            step={1}
            value={levers.schemaValidationStrictnessPct}
            onChange={(e) =>
              onChange({ ...levers, schemaValidationStrictnessPct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="step-budget" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Max Agent Step Budget
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.maxAgentStepBudget} steps
            </span>
          </div>
          <input
            id="step-budget"
            type="range"
            min={4}
            max={24}
            step={1}
            value={levers.maxAgentStepBudget}
            onChange={(e) =>
              onChange({ ...levers, maxAgentStepBudget: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div className="space-y-3 border-t border-[#EAEAEA] dark:border-[#222222] pt-4">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Idempotent Snapshot Rollback
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Auto-reverts ERP state on failed assertion
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.idempotentRollbackEnabled}
              onChange={(e) =>
                onChange({ ...levers, idempotentRollbackEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Human FDE Sign-Off Gate
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Requires diff approval before prod apply
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.humanApprovalGateEnabled}
              onChange={(e) =>
                onChange({ ...levers, humanApprovalGateEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
