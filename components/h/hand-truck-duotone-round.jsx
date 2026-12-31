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
		"content": `<style>.aim7z3byj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M15.213 13.148a2 2 0 0 1-2.574-1.17l-1.405-3.746a2 2 0 0 1 1.17-2.575l3.746-1.404a2 2 0 0 1 2.575 1.17l1.404 3.746a2 2 0 0 1-.05 1.53a2 2 0 0 1-1.12 1.044l-1.873.703Z");
}

.ft5dv1b6b {
  fill: none;
}

.xaiu_dz4d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h.614a2 2 0 0 1 1.873 1.298l4.81 12.83m2.576 1.17l7.49-2.81M9 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0m8.086-6.554l1.873-.703a2 2 0 0 0 1.17-2.574l-1.404-3.746a2 2 0 0 0-2.575-1.17l-3.746 1.404a2 2 0 0 0-1.17 2.575l1.405 3.746a2 2 0 0 0 2.574 1.17z");
}
</style><g class="ft5dv1b6b"><path class="aim7z3byj"/><path class="xaiu_dz4d"/></g>`,
		"fallback": "coolicons:hand-truck-duotone-round",
	});
}

export default Component;
