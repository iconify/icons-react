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

.kr6q3wb5i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.434 6.652A2 2 0 0 1 21 8.604v6.792a2 2 0 0 1-1.566 1.952L4.952 20.566A1.602 1.602 0 0 1 3 19V5a1.604 1.604 0 0 1 1.952-1.566Z");
}

.vybi4uo5h {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 5l7.434 1.652A2 2 0 0 1 21 8.604v6.792a2 2 0 0 1-1.566 1.952L4.952 20.566A1.604 1.604 0 0 1 3 19V5c0-1.026.95-1.789 1.952-1.566z");
}
</style><g class="ft5dv1b6b"><path class="kr6q3wb5i"/><path class="vybi4uo5h"/></g>`,
		"fallback": "coolicons:trapezoid-duotone-round",
	});
}

export default Component;
