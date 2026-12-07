import { AdBreakOpts, SlateOpts } from 'eyevinn-channel-engine';

function isTrue(s: string): boolean {
  const regex = /^\s*(true|1)\s*$/i;
  return regex.test(s);
}

/**
 * Build the engine-level `adBreak` options from the `OPTS_AD_*` environment
 * variables.
 *
 * Returns `undefined` unless `OPTS_AD_BREAK_ENABLED` is truthy. When the feature
 * is disabled we deliberately attach no `adBreak` key to the engine options at
 * all, so the served manifest stays byte-identical to the default-off behaviour.
 *
 * Validation (e.g. requiring an absolute http(s) `adServerUri`) is intentionally
 * left to the channel-engine constructor, which throws on a bad configuration so
 * the container fails fast with the engine's own error message.
 */
export function buildAdBreakOpts(
  env: NodeJS.ProcessEnv = process.env
): AdBreakOpts | undefined {
  if (!env.OPTS_AD_BREAK_ENABLED || !isTrue(env.OPTS_AD_BREAK_ENABLED)) {
    return undefined;
  }

  const adBreak: AdBreakOpts = { enabled: true };

  if (env.OPTS_AD_SERVER_URI) {
    adBreak.adServerUri = env.OPTS_AD_SERVER_URI;
  }

  const slate: Partial<SlateOpts> = {};
  if (env.OPTS_AD_SLATE_URI) {
    slate.uri = env.OPTS_AD_SLATE_URI;
  }
  if (env.OPTS_AD_SLATE_DURATION_MS) {
    slate.duration = parseInt(env.OPTS_AD_SLATE_DURATION_MS);
  }
  if (env.OPTS_AD_SLATE_REPETITIONS) {
    slate.repetitions = parseInt(env.OPTS_AD_SLATE_REPETITIONS);
  }
  if (Object.keys(slate).length > 0) {
    adBreak.slate = slate as SlateOpts;
  }

  return adBreak;
}
