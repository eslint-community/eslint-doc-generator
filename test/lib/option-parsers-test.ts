import {
  parseConfigEmojiOptions,
  parseRuleListColumnsOption,
  parseRuleDocNoticesOption,
} from '../../lib/option-parsers.js';
import { EMOJI_CONFIGS, EMOJI_FIXABLE } from '../../lib/emojis.js';
import { mockPlugin } from '../../lib/mock-plugin.js';

describe('option-parsers', function () {
  describe('parseConfigEmojiOptions', function () {
    it('handles undefined configEmoji and returns default emojis', function () {
      const result = parseConfigEmojiOptions(mockPlugin, undefined);

      // Should return default emojis for recognized configs.
      expect(result).toContainEqual({ config: 'recommended', emoji: '✅' });
      expect(result).toContainEqual({ config: 'all', emoji: '🌐' });
    });

    it('allows a default config emoji to be used for another config', function () {
      const result = parseConfigEmojiOptions(mockPlugin, [
        ['recommended', EMOJI_CONFIGS.errors],
      ]);

      expect(result).toContainEqual({
        config: 'recommended',
        emoji: EMOJI_CONFIGS.errors,
      });
    });

    it('reports the passed emoji when it is still reserved', function () {
      expect(() =>
        parseConfigEmojiOptions(mockPlugin, [['recommended', EMOJI_FIXABLE]]),
      ).toThrow(`Cannot specify reserved emoji ${EMOJI_FIXABLE}.`);
    });
  });

  describe('parseRuleListColumnsOption', function () {
    it('handles undefined input', function () {
      const result = parseRuleListColumnsOption(undefined);
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('parseRuleDocNoticesOption', function () {
    it('handles undefined input', function () {
      const result = parseRuleDocNoticesOption(undefined);
      expect(result.length).toBeGreaterThan(0);
    });
  });
});
