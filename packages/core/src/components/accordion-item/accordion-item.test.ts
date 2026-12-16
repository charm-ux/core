import { elementUpdated, expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { CoreAccordionItemTests } from './accordion-item.test-harness.js';
import type { CoreAccordionItem } from './index.js';
import './index.js';

new CoreAccordionItemTests().runTests(
  config => html`<ch-accordion-item ${config}><span slot="heading">accordion item</span></ch-accordion-item>`
);

describe('accordion keyboard focus', () => {
  it('keeps the focus outline inside the clipped base, both closed and open', async () => {
    const container = await fixture<HTMLDivElement>(html`
      <div>
        <button>Start</button>
        <ch-accordion-item heading="Keyboard focus"></ch-accordion-item>
        <button>End</button>
      </div>
    `);
    const item = container.querySelector<CoreAccordionItem>('ch-accordion-item')!;
    const summary = item.shadowRoot!.querySelector('summary')!;
    const base = item.shadowRoot!.querySelector('details')!;
    container.querySelector('button')!.focus();
    await sendKeys({ press: 'Tab' });

    for (const open of [false, true]) {
      item.open = open;
      await elementUpdated(item);
      expect(item.shadowRoot!.activeElement).to.equal(summary);
      expect(summary.matches(':focus-visible')).to.be.true;
      const style = getComputedStyle(summary);
      const width = parseFloat(style.outlineWidth);
      expect(style.outlineStyle).to.equal('solid');
      expect(width).to.be.at.least(2);
      expect(style.outlineColor).to.not.equal('rgba(0, 0, 0, 0)');
      expect(parseFloat(style.outlineOffset)).to.be.at.most(-width);
      const summaryRect = summary.getBoundingClientRect();
      const baseRect = base.getBoundingClientRect();
      expect(summaryRect.left).to.be.at.least(baseRect.left);
      expect(summaryRect.right).to.be.at.most(baseRect.right);
      expect(summaryRect.top).to.be.at.least(baseRect.top);
      expect(summaryRect.bottom).to.be.at.most(baseRect.bottom);
    }

    await sendKeys({ press: 'Tab' });
    expect(getComputedStyle(summary).outlineStyle).to.equal('none');
  });
});
