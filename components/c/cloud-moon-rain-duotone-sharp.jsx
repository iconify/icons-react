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

.ox68llb2x {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5.667 16a2.667 2.667 0 0 1 0-5.333C7 6.667 13 7.333 13 12a2 2 0 1 1 0 4ZM21 8a5 5 0 0 1-3.127 4.636m-6.159-7.211A5 5 0 0 1 16 3a3.557 3.557 0 1 0 5 5M7 19l-1 2m5-2l-1 2");
}

.pnmr2mb2x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5.667 16a2.668 2.668 0 0 1-2.31-4a2.67 2.67 0 0 1 2.31-1.333C7 6.667 13 7.333 13 12a2 2 0 1 1 0 4Z");
}
</style><g class="ft5dv1b6b"><path class="pnmr2mb2x"/><path class="ox68llb2x"/></g>`,
		"fallback": "coolicons:cloud-moon-rain-duotone-sharp",
	});
}

export default Component;
