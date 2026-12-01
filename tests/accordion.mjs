import assert from 'node:assert/strict';
import { openExample } from './helpers/catalogue.mjs';

const { command, evaluate, click, key, close } = await openExample('accordion');
const summary = '.demo-card__preview details:first-child > summary';
try {
  for (const width of [320, 1280]) {
    await command('Emulation.setDeviceMetricsOverride', { width, height: 800, mobile: false, deviceScaleFactor: 1 });
    for (const scheme of ['light', 'dark']) {
      await evaluate((scheme) => (document.documentElement.dataset.colorScheme = scheme), scheme);
      await click(summary);
      assert.ok(await evaluate(() => document.querySelector('.demo-card__preview details').open));
      await key('Tab');
      assert.equal(await evaluate(() => document.activeElement.getAttribute('href')), './card.html');
      await key('Tab', 8);
      assert.ok(await evaluate(() => getComputedStyle(document.activeElement).outlineStyle === 'solid'));
      await key(' ');
      assert.ok(await evaluate(() => !document.querySelector('.demo-card__preview details').open));
      await key('Enter');
      assert.ok(await evaluate(() => document.querySelector('.demo-card__preview details').open));
      const dimensions = await evaluate((sel) => {
        const el = document.querySelector(sel);
        return [el.clientHeight, el.scrollWidth, el.clientWidth];
      }, summary);
      assert.ok(dimensions[0] >= 44 && dimensions[1] === dimensions[2]);
      if (width === 320) assert.ok(dimensions[0] > 44);
      await key('Enter');
      await click('.demo-card__preview .hb-checkbox__label');
      assert.ok(await evaluate(() => document.querySelector('.demo-card__preview input').checked));
      await key(' ');
      assert.ok(await evaluate(() => !document.querySelector('.demo-card__preview input').checked));
      console.log(width, scheme, 'native disclosure', dimensions);
    }
  }
  const padding = await evaluate(() => {
    const source = document.querySelector('.demo-card__source');
    source.style.setProperty('--hb-accordion-padding', '19px');
    return [...source.children].map((element) => getComputedStyle(element).paddingInlineStart);
  });
  assert.deepEqual(padding, ['19px', '19px']);
  await command('Emulation.setScriptExecutionDisabled', { value: true });
  await command('Page.reload');
  // Use the DOM protocol while page scripts are disabled.
  let source;
  for (let attempt = 0; attempt < 50 && !source; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 30));
    const { root } = await command('DOM.getDocument');
    source = (await command('DOM.querySelector', { nodeId: root.nodeId, selector: '.demo-card__source > summary' }))
      .nodeId;
  }
  assert.ok(source);
  await command('DOM.scrollIntoViewIfNeeded', { nodeId: source });
  await command('DOM.focus', { nodeId: source });
  await key('Enter');
  const { root } = await command('DOM.getDocument');
  const { nodeId } = await command('DOM.querySelector', {
    nodeId: root.nodeId,
    selector: 'details.demo-card__source[open] pre code',
  });
  assert.ok(nodeId, 'HTML source must open with JavaScript disabled');
  const { outerHTML } = await command('DOM.getOuterHTML', { nodeId });
  assert.ok(outerHTML.includes('&lt;details'));
  console.log('Generated HTML source opens using Enter with page scripts disabled');
} finally {
  await close();
}
