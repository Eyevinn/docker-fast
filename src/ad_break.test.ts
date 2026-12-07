import { buildAdBreakOpts } from './ad_break';

describe('buildAdBreakOpts', () => {
  test('returns undefined when OPTS_AD_BREAK_ENABLED is unset', () => {
    expect(buildAdBreakOpts({})).toBeUndefined();
  });

  test('returns undefined when OPTS_AD_BREAK_ENABLED is false', () => {
    expect(
      buildAdBreakOpts({ OPTS_AD_BREAK_ENABLED: 'false' })
    ).toBeUndefined();
  });

  test('builds adBreak with enabled true and adServerUri', () => {
    expect(
      buildAdBreakOpts({
        OPTS_AD_BREAK_ENABLED: 'true',
        OPTS_AD_SERVER_URI: 'https://ads.example.com/vast'
      })
    ).toEqual({
      enabled: true,
      adServerUri: 'https://ads.example.com/vast'
    });
  });

  test('treats "1" as truthy for the enabled flag', () => {
    expect(buildAdBreakOpts({ OPTS_AD_BREAK_ENABLED: '1' })).toEqual({
      enabled: true
    });
  });

  test('maps all slate sub-fields and parses numbers', () => {
    expect(
      buildAdBreakOpts({
        OPTS_AD_BREAK_ENABLED: 'true',
        OPTS_AD_SERVER_URI: 'https://ads.example.com/vast',
        OPTS_AD_SLATE_URI: 'https://cdn.example.com/slate.m3u8',
        OPTS_AD_SLATE_DURATION_MS: '3000',
        OPTS_AD_SLATE_REPETITIONS: '5'
      })
    ).toEqual({
      enabled: true,
      adServerUri: 'https://ads.example.com/vast',
      slate: {
        uri: 'https://cdn.example.com/slate.m3u8',
        duration: 3000,
        repetitions: 5
      }
    });
  });

  test('omits slate entirely when no slate env vars are set', () => {
    const opts = buildAdBreakOpts({
      OPTS_AD_BREAK_ENABLED: 'true',
      OPTS_AD_SERVER_URI: 'https://ads.example.com/vast'
    });
    expect(opts).not.toHaveProperty('slate');
  });

  test('includes only the slate sub-fields that are set', () => {
    const opts = buildAdBreakOpts({
      OPTS_AD_BREAK_ENABLED: 'true',
      OPTS_AD_SLATE_URI: 'https://cdn.example.com/slate.m3u8'
    });
    expect(opts?.slate).toEqual({
      uri: 'https://cdn.example.com/slate.m3u8'
    });
  });

  test('omits adServerUri when the env var is not set', () => {
    const opts = buildAdBreakOpts({ OPTS_AD_BREAK_ENABLED: 'true' });
    expect(opts).not.toHaveProperty('adServerUri');
  });
});
