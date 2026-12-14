import type {
  ErpHarnessTrack,
  HarnessLevers,
  HarnessStagePoint,
  HarnessSummary,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function roundTo(v: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

export function evaluateErpHarness(
  track: ErpHarnessTrack,
  levers: HarnessLevers,
): HarnessSummary {
  const replays = clamp(levers.sandboxReplayRuns, 1, 10);
  const schema = clamp(levers.schemaValidationStrictnessPct, 65, 100);
  const steps = clamp(levers.maxAgentStepBudget, 4, 24);

  const taskSuccessRatePct = roundTo(
    clamp(
      track.baseSuccessRatePct +
        Math.log2(replays + 1) * 2.4 +
        (schema - 80) * 0.22 +
        Math.min(steps, 16) * 0.15 +
        (levers.idempotentRollbackEnabled ? 1.8 : 0) -
        3.5,
      68,
      99.2,
    ),
    1,
  );

  const rollbackRiskPct = roundTo(
    clamp(
      7.2 -
        replays * 0.35 -
        (schema - 65) * 0.08 -
        (levers.idempotentRollbackEnabled ? 2.1 : 0) -
        (levers.humanApprovalGateEnabled ? 1.2 : 0),
      0.3,
      14.0,
    ),
    2,
  );

  const goLiveDays = roundTo(
    clamp(
      track.baseRolloutDays * (1 - (taskSuccessRatePct - 65) * 0.014) +
        (levers.humanApprovalGateEnabled ? 1.5 : 0),
      6.0,
      70.0,
    ),
    1,
  );

  const fdeHoursSavedPerSprint = Math.round(
    (taskSuccessRatePct / 100) * 85 * (levers.idempotentRollbackEnabled ? 1.2 : 1.0),
  );

  const stageNames = ['Schema Parse', 'Sandbox Seed', 'Tool Execute', 'Replay Verify', 'Diff Audit', 'Prod Apply'];
  const stages: HarnessStagePoint[] = stageNames.map((stage, i) => ({
    stage,
    passRatePct: roundTo(clamp(78 + (taskSuccessRatePct - 78) * ((i + 1) / stageNames.length), 70, 99.5), 1),
    rollbackRiskPct: roundTo(clamp(rollbackRiskPct * (1.4 - i * 0.08), 0.2, 14), 2),
  }));

  return {
    taskSuccessRatePct,
    rollbackRiskPct,
    goLiveDays,
    fdeHoursSavedPerSprint,
    stages,
  };
}
