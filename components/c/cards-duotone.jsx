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

.v9upf74vu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 10a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm7.404-6a2 2 0 0 1 2.124-.961l6.864 1.373a2 2 0 0 1 1.57 2.353l-1.766 8.825A2 2 0 0 1 18 17.046");
}

.wa2x-2bpw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 8h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2");
}
</style><g class="ft5dv1b6b"><path class="wa2x-2bpw"/><path class="v9upf74vu"/></g>`,
		"fallback": "coolicons:cards-duotone",
	});
}

export default Component;
