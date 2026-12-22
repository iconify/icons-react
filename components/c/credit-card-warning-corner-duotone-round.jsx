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

.v-ox9fbjk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.535M3 9h18M7 15h4m7 0v3m0 3h.01");
}

.w4e8-1bfw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9v2.535h-1A4 4 0 0 0 14 15v4H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="w4e8-1bfw"/><path class="v-ox9fbjk"/></g>`,
		"fallback": "coolicons:credit-card-warning-corner-duotone-round",
	});
}

export default Component;
