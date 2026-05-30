import { describe, expect, it } from 'vitest';
import type { ResolvedObservabilityConfig } from '../core/models/config-types.js';
import { resolveEffectiveObservability } from '../infra/observability/observabilityConfig.js';

function config(overrides: Partial<ResolvedObservabilityConfig>): ResolvedObservabilityConfig {
  return {
    enabled: false,
    monitor: false,
    sessionLogExporter: false,
    usageEventsPhase: false,
    ...overrides,
  };
}

describe('resolveEffectiveObservability', () => {
  it('keeps observability enabled when the shadow session log exporter is configured', () => {
    const resolved = resolveEffectiveObservability(config({ enabled: true, sessionLogExporter: true }));
    expect(resolved.enabled).toBe(true);
  });

  it('keeps observability enabled when the monitor exporter is configured', () => {
    const resolved = resolveEffectiveObservability(config({ enabled: true, monitor: true }));
    expect(resolved.enabled).toBe(true);
  });

  it('disables observability when enabled but no exporter is configured', () => {
    const resolved = resolveEffectiveObservability(config({ enabled: true }));
    expect(resolved.enabled).toBe(false);
  });

  it('leaves a disabled config disabled', () => {
    const resolved = resolveEffectiveObservability(config({ enabled: false, sessionLogExporter: true }));
    expect(resolved.enabled).toBe(false);
  });
});
