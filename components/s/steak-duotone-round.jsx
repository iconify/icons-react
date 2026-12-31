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
		"content": `<style>.fcgol6fge {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3c5 0 8 2 8 6s-3 4.5-6 6s-5 2-8 2c-2.5 0-4-1-4-3c0-2.5 2-3 2-5c0-4 3-6 8-6m-1 6a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-9 5v3c0 2.5 1.5 4 4 4c3 0 5-.5 8-2s6-2 6-6V9");
}

.ft5dv1b6b {
  fill: none;
}

.p6va24bih {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9v4c0 4-3 4.5-6 6s-5 2-8 2c-2.497-.001-3.999-1.503-4-4v-3c0-2.5 2-3 2-5c0-4 3-6 8-6s8 2 8 6m-8.976.313a2 2 0 1 0 3.952-.628a2 2 0 0 0-3.952.628");
}
</style><g class="ft5dv1b6b"><path class="p6va24bih"/><path class="fcgol6fge"/></g>`,
		"fallback": "coolicons:steak-duotone-round",
	});
}

export default Component;
