import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bq53zre-s {
  fill: var(--svg-color--d32626, #d32626);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.f16dqpn9z {
  fill: var(--svg-color--0065a9, #0065a9);
  d: path("m29.16 11.23l-4.33-2.08a1.3 1.3 0 0 0-1.49.25L9.2 22.31a.9.9 0 0 0-.06 1.24l.05.05l1.16 1.06a.9.9 0 0 0 1.12.04L28.5 11.77a.87.87 0 0 1 1.39.7v-.06a1.3 1.3 0 0 0-.74-1.18");
}

.g_5wihbew {
  fill: var(--svg-color--1f9cf0, #1f9cf0);
  d: path("M24.83 29.77a1.3 1.3 0 0 1-1.49-.25a.77.77 0 0 0 1.31-.55V9.95a.77.77 0 0 0-1.3-.55a1.3 1.3 0 0 1 1.48-.25l4.33 2.08a1.3 1.3 0 0 1 .74 1.18v14.1a1.3 1.3 0 0 1-.74 1.18Z");
}

.wxzuxrbni {
  fill: var(--svg-color--d32626, #d32626);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.z1qocxn1t {
  fill: var(--svg-color--007acc, #007acc);
  d: path("m29.16 27.69l-4.33 2.08a1.3 1.3 0 0 1-1.49-.25L9.2 16.6a.9.9 0 0 1-.06-1.24l.05-.05l1.16-1.06a.9.9 0 0 1 1.12-.04L28.5 27.15a.87.87 0 0 0 1.39-.7v.06a1.3 1.3 0 0 1-.74 1.18");
}
</style><path class="wxzuxrbni"/><path class="bq53zre-s"/><path class="f16dqpn9z"/><path class="z1qocxn1t"/><path class="g_5wihbew"/>`,
		"fallback": "vscode-icons:folder-type-vscode-test-opened",
	});
}

export default Component;
