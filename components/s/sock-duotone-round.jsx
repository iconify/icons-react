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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.h99a_y9iq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 5v2.343a4 4 0 0 0 1.172 2.829L17 13c3.994 4.006-1.994 9.994-6 6l-4.828-4.828A4 4 0 0 1 5 11.343V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2");
}

.wdgjdq_tu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 7v.343a4 4 0 0 0 1.172 2.829L17 13c4 4-2 10-6 6l-4.828-4.828A4 4 0 0 1 5 11.343V7m0 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2Z");
}
</style><g class="ft5dv1b6b"><path class="h99a_y9iq"/><path class="wdgjdq_tu"/></g>`,
		"fallback": "coolicons:sock-duotone-round",
	});
}

export default Component;
