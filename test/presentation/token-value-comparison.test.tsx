import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { TokenValueComparison, type Feedback } from '@presentation/App/components/TokensWorkbench/components/TokenValueComparison';

const feedback: Feedback = {
  tokenId: 'token', tab: 'authored', colorChanged: false,
  applied: 'rgb(0 0 0)', draft: 'rgb(0 0 0)',
  appliedMessage: 'Applied color', draftMessage: 'Draft color',
};
const render = (changes: Partial<Feedback> = {}) => renderToStaticMarkup(createElement(TokenValueComparison, { feedback: { ...feedback, ...changes } }));
it('shows only the applied swatch when color is unchanged, with an accessible label', () => {
  const html = render();
  expect(html.match(/header-specimen/g)).toHaveLength(1);
  expect(html).toContain('class="sr-only">Current');
  expect(html).not.toContain('>New<');
});
it('adds the draft swatch for a color change without visible labels', () => {
  const html = render({colorChanged: true, draft: 'rgb(255 0 0)'});
  expect(html.match(/header-specimen/g)).toHaveLength(2);
  expect(html).toContain('class="sr-only">New');
});
it('retains invalid-draft feedback and applied-only resolved inspection', () => {
  expect(render({colorChanged: true, draft: undefined})).toContain('Preview unavailable');
  expect(render({colorChanged: true, tab: 'resolved'}).match(/header-specimen/g)).toHaveLength(1);
});
