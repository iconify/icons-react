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
		"content": `<style>.fl06tbdfm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 15v-1a8 8 0 1 1 16 0v1M12 4v2m-8 9a17 17 0 0 1 16 0c.61.33 1 1.01 1 1.73V18a2.006 2.006 0 0 1-3.06 1.7a11.23 11.23 0 0 0-11.88 0A2.006 2.006 0 0 1 3 18v-1.27c0-.72.39-1.4 1-1.73");
}

.ft5dv1b6b {
  fill: none;
}

.tri6w0wrr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 15.6V14a8 8 0 0 1 16 0v1.6l1 1.4v1a2.006 2.006 0 0 1-3.06 1.7a11.23 11.23 0 0 0-11.88 0A2.006 2.006 0 0 1 3 18v-1Z");
}
</style><g class="ft5dv1b6b"><path class="tri6w0wrr"/><path class="fl06tbdfm"/></g>`,
		"fallback": "coolicons:cap-duotone-round",
	});
}

export default Component;
