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
		"content": `<style>.e0bc0eqcd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m13 8l-3 3h4l-3 3m1 4H6a2 2 0 0 1-2-2v-5.528a2 2 0 0 1 .211-.894l2.236-4.472A2 2 0 0 1 8.237 4h7.527a2 2 0 0 1 1.789 1.106l2.236 4.472a2 2 0 0 1 .211.894V16a2 2 0 0 1-2 2zm-6 0h2v2H6Zm10 0h2v2h-2ZM3 10h1m16 0h1");
}

.ft5dv1b6b {
  fill: none;
}

.y896zhbka {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 18H6a2 2 0 0 1-2-2v-5.528c0-.31.072-.617.211-.894l2.236-4.472A2 2 0 0 1 8.236 4h7.528a2 2 0 0 1 1.789 1.106l2.236 4.472c.139.277.211.584.211.894V16a2 2 0 0 1-2 2");
}
</style><g class="ft5dv1b6b"><path class="y896zhbka"/><path class="e0bc0eqcd"/></g>`,
		"fallback": "coolicons:car-electric-duotone",
	});
}

export default Component;
