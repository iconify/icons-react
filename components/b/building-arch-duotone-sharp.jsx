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

.pu2_e7brl {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21h18M4 21V5h16v16M8 21v-6a4 4 0 1 1 8 0v6");
}

.t49rd7b1x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 5h16v16H4Z");
}
</style><g class="ft5dv1b6b"><path class="t49rd7b1x"/><path class="pu2_e7brl"/></g>`,
		"fallback": "coolicons:building-arch-duotone-sharp",
	});
}

export default Component;
