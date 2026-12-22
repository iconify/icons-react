import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.fe2pxobtb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 18a2 2 0 0 1-2-2v-6a4 4 0 0 1 4-4h8c.613 0 1.387.774 2 2l2 4h1a1 1 0 0 1 1 1v3a2 2 0 0 1-2 2M9 18h6M3 12h16m-7-6v6m-7 6a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.ft5dv1b6b {
  fill: none;
}

.rx2g-7v8c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 12h1a1 1 0 0 1 1 1v3a2 2 0 0 1-2 2a1.999 1.999 0 0 0-3-1.732c-.619.357-1 1.017-1 1.732H9a1.999 1.999 0 0 0-3-1.732c-.619.357-1 1.017-1 1.732a2 2 0 0 1-2-2v-6a4 4 0 0 1 4-4h8c.85.001 1.674 1.349 2 2Z");
}
</style><g class="ft5dv1b6b"><path class="rx2g-7v8c"/><path class="fe2pxobtb"/></g>`,
		"fallback": "coolicons:van-duotone-round",
	});
}

export default Component;
