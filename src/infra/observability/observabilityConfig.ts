import type { ResolvedObservabilityConfig } from '../../core/models/config-types.js';

/**
 * The shadow session log and monitor.json are the only OpenTelemetry exporters
 * TAKT wires up. When observability is enabled but neither is configured there
 * is nothing to export, so treat it as disabled — this keeps the SDK from
 * starting and keeps span/metric capture inert (no prompt attributes built).
 */
export function resolveEffectiveObservability(
  config: ResolvedObservabilityConfig,
): ResolvedObservabilityConfig {
  const hasExporter = config.enabled === true
    && (config.sessionLogExporter === true || config.monitor === true);
  return hasExporter ? config : { ...config, enabled: false };
}
