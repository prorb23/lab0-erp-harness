import type { ErpHarnessTrack } from '../engine/types';

export const LAB0_HARNESS_TRACKS: ErpHarnessTrack[] = [
  {
    id: 'netsuite-fde',
    name: 'NetSuite Chart-of-Accounts & SuiteScript Harness',
    shortLabel: 'NetSuite Harness',
    stackBadge: 'Agent Harness · Sandbox Replay · SuiteScript',
    description:
      'Automates subsidiary setup, COA mapping, and SuiteScript regression verification inside isolated ERP sandboxes.',
    baseSuccessRatePct: 86.2,
    baseRolloutDays: 42,
    defaultLevers: {
      sandboxReplayRuns: 5,
      schemaValidationStrictnessPct: 92,
      maxAgentStepBudget: 12,
      idempotentRollbackEnabled: true,
      humanApprovalGateEnabled: true,
    },
  },
  {
    id: 'sap-s4-migration',
    name: 'SAP S/4HANA Data Migration & Config Agent',
    shortLabel: 'SAP S/4HANA',
    stackBadge: 'BAPI/OData · Deterministic Evals · Rollback',
    description:
      'Validates vendor master, BOMs, and GL balances across multi-step agentic migration trajectories.',
    baseSuccessRatePct: 83.8,
    baseRolloutDays: 68,
    defaultLevers: {
      sandboxReplayRuns: 6,
      schemaValidationStrictnessPct: 95,
      maxAgentStepBudget: 16,
      idempotentRollbackEnabled: true,
      humanApprovalGateEnabled: true,
    },
  },
  {
    id: 'odoo-workday-sync',
    name: 'Odoo & Workday Custom Workflow Harness',
    shortLabel: 'Odoo / Workday',
    stackBadge: 'Tool Sandbox · JSON Schema · FDE Ops',
    description:
      'Accelerates forward-deployed ERP customizations with deterministic replay and human sign-off gates.',
    baseSuccessRatePct: 88.4,
    baseRolloutDays: 28,
    defaultLevers: {
      sandboxReplayRuns: 4,
      schemaValidationStrictnessPct: 90,
      maxAgentStepBudget: 10,
      idempotentRollbackEnabled: true,
      humanApprovalGateEnabled: false,
    },
  },
];
