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

.knt-4n5fd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 5a1 1 0 1 1 2 0a1 1 0 0 1-2 0");
}

.ob8z2fbxr {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 9l-5 3l4 2l-2 3m3-8l4 3M3 15l15 5c1.5.5 3 0 3-2M4 5l8 4m2-4a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><g class="ft5dv1b6b"><path class="knt-4n5fd"/><path class="ob8z2fbxr"/></g>`,
		"fallback": "coolicons:skiing-duotone-round",
	});
}

export default Component;
