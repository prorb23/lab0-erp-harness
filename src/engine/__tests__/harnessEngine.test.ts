import { describe, expect, it } from 'vitest';
import { LAB0_HARNESS_TRACKS } from '../../data/harnessTracks';
import { evaluateErpHarness } from '../harnessEngine';

describe('evaluateErpHarness', () => {
  const track = LAB0_HARNESS_TRACKS[0];

  it('produces 6 harness stages and valid ERP metrics', () => {
    const summary = evaluateErpHarness(track, track.defaultLevers);
    expect(summary.stages).toHaveLength(6);
    expect(summary.taskSuccessRatePct).toBeGreaterThan(75);
    expect(summary.goLiveDays).toBeGreaterThan(5);
  });

  it('reduces rollback risk when idempotent rollback is enabled', () => {
    const off = evaluateErpHarness(track, {
      ...track.defaultLevers,
      idempotentRollbackEnabled: false,
    });
    const on = evaluateErpHarness(track, {
      ...track.defaultLevers,
      idempotentRollbackEnabled: true,
    });
    expect(on.rollbackRiskPct).toBeLessThan(off.rollbackRiskPct);
  });
});
