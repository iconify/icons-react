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
		"content": `<style>.bvpygbbxu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9v3.12a4 4 0 0 0-1-.12h-3.985A4 4 0 0 0 12 16.019V19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}

.ft5dv1b6b {
  fill: none;
}

.p0854dbqr {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3M3 9h18M7 15h4m5 1l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="bvpygbbxu"/><path class="p0854dbqr"/></g>`,
		"fallback": "coolicons:credit-card-close-corner-duotone-round",
	});
}

export default Component;
