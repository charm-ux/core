import { elementUpdated, expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import './index.js';
import '../select/index.js';
import '../text-area/index.js';
import { CoreInputTests } from './input.test-harness.js';
import type { CharmFormControlElement } from '../../base/index.js';

new CoreInputTests().runTests(config => html`<ch-input label="Test" ${config}></ch-input>`);

describe('native form control keyboard focus', () => {
  const controls = [
    { name: 'input', template: html`<ch-input label="Input"></ch-input>` },
    {
      name: 'select',
      template: html`<ch-select label="Select"><option value="one">One</option></ch-select>`,
    },
    { name: 'text area', template: html`<ch-text-area label="Text area"></ch-text-area>` },
    { name: 'range', template: html`<ch-input type="range" label="Range"></ch-input>` },
  ];

  for (const { name, template } of controls) {
    it(`outlines the ${name} wrapper independently of its invalid border`, async () => {
      const container = await fixture<HTMLDivElement>(html`
        <div><button>Start</button>${template}<button>End</button></div>
      `);
      const control = container.querySelector<CharmFormControlElement>('ch-input, ch-select, ch-text-area')!;
      const native = control.shadowRoot!.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        '.form-control-base-input'
      )!;
      const wrapper = control.shadowRoot!.querySelector<HTMLElement>('.form-control-input')!;
      const start = container.querySelector('button')!;

      start.focus();
      await sendKeys({ press: 'Tab' });
      // Safari's system keyboard settings can skip range inputs during Tab navigation.
      native.focus();
      expect(control.shadowRoot!.activeElement).to.equal(native);
      expect(native.matches(':focus-visible')).to.be.true;
      const focused = getComputedStyle(wrapper);
      expect(focused.outlineStyle).to.equal('solid');
      expect(parseFloat(focused.outlineWidth)).to.be.at.least(2);
      const focusColor = focused.outlineColor;
      expect(focusColor).to.not.equal('rgba(0, 0, 0, 0)');

      start.focus();
      await elementUpdated(control);
      expect(getComputedStyle(wrapper).outlineStyle).to.equal('none');
      control.setCustomValidity('Invalid after interaction');
      await elementUpdated(control);
      expect(control).to.have.attribute('invalid');
      expect(control.shadowRoot!.querySelector('.form-control-has-interaction')).to.not.be.null;
      const invalidBorder = getComputedStyle(wrapper).borderColor;

      start.focus();
      await sendKeys({ press: 'Tab' });
      native.focus();
      const invalidFocused = getComputedStyle(wrapper);
      expect(invalidFocused.outlineStyle).to.equal('solid');
      expect(parseFloat(invalidFocused.outlineWidth)).to.be.at.least(2);
      expect(invalidFocused.outlineColor).to.equal(focusColor);
      if (name !== 'range') {
        expect(invalidFocused.borderColor).to.equal(invalidBorder);
      }
    });
  }
});
