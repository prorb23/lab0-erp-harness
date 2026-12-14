export type ErpHarnessTrackId = 'netsuite-fde' | 'sap-s4-migration' | 'odoo-workday-sync';

export interface HarnessLevers {
  sandboxReplayRuns: number; // 1 to 10
  schemaValidationStrictnessPct: number; // 65 to 100
  maxAgentStepBudget: number; // 4 to 24
  idempotentRollbackEnabled: boolean;
  humanApprovalGateEnabled: boolean;
}

export interface ErpHarnessTrack {
  id: ErpHarnessTrackId;
  name: string;
  shortLabel: string;
  stackBadge: string;
  description: string;
  baseSuccessRatePct: number;
  baseRolloutDays: number;
  defaultLevers: HarnessLevers;
}

export interface HarnessStagePoint {
  stage: string;
  passRatePct: number;
  rollbackRiskPct: number;
}

export interface HarnessSummary {
  taskSuccessRatePct: number;
  rollbackRiskPct: number;
  goLiveDays: number;
  fdeHoursSavedPerSprint: number;
  stages: HarnessStagePoint[];
}
