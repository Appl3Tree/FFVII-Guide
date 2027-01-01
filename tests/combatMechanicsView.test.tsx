import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CombatMechanicsView } from '../src/components/views/CombatMechanicsView';
import {
  COMBAT_MECHANICS_ANCHOR_IDS,
  MECHANICS_SUB_TABS,
} from '../src/data/combatMechanics';

const PROTECTED_SPOILER_PATTERNS: readonly RegExp[] = [
  /\bAeris['’]?s?\s+(?:tragic\s+)?(?:death|ghost)\b/i,
  /\bAeris\s+(?:dies|is\s+killed|leaves\s+permanently)\b/i,
  /\bkilled\s+by\s+Sephiroth\b/i,
  /\bSafer[·\-\s]?Sephiroth\b/i,
  /\bBizarro[·\-\s]?Sephiroth\b/i,
  /\bJenova[·\-\s]?SYNTHESIS\b/i,
  /\bSuper\s*Nova\b/i,
  /\bPale\s*Horse\b/i,
  /\bZack\b/i,
  /\bReeve\b/i,
  /\bnever\s+in\s+SOLDIER\b/i,
];

describe('CombatMechanicsView SSR anchor coverage, spoiler safety, and CSP/HTML hygiene', () => {
  it('renders all 5 sub-tabs cleanly with all 30 anchors, zero spoiler leaks, zero inline styles, and zero nested buttons in labels', () => {
    const noopNavigate = () => {};
    const renderedIds = new Set<string>();

    for (const tab of MECHANICS_SUB_TABS) {
      const html = renderToStaticMarkup(
        <CombatMechanicsView onNavigate={noopNavigate} subTab={tab.id} />,
      );

      for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
        renderedIds.add(m[1]);
      }

      const visibleText = html.replace(/<[^>]+>/g, ' ');
      const ariaAttrs = [...html.matchAll(/(?:aria-label|title)="([^"]*)"/g)]
        .map((m) => m[1])
        .join(' ');

      for (const re of PROTECTED_SPOILER_PATTERNS) {
        expect(visibleText).not.toMatch(re);
        expect(ariaAttrs).not.toMatch(re);
      }

      expect(html).not.toMatch(/\bstyle\s*=/i);
      expect(html).not.toMatch(/<label\b[^>]*>(?:(?!<\/label>)[\s\S])*?<button\b/i);
      expect(html).not.toContain('“&quot;');
      expect(html).not.toContain('&quot;”');
      expect(html).not.toContain('Avoid: AVOID');
      expect(html).not.toContain('Watch out: CRITICAL WARNING');
      if (tab.id === 'statuses-elements') {
        expect(html).toContain('aria-pressed="true"');
      }
    }

    for (const anchorId of COMBAT_MECHANICS_ANCHOR_IDS) {
      expect(
        renderedIds.has(anchorId),
        `Missing rendered DOM anchor id="${anchorId}" in CombatMechanicsView`,
      ).toBe(true);
    }
  });
});
