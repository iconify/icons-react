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

.godhvyb-m {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m1 13.686V21H3a6 6 0 0 1 10.489-3.981l-.74.657l-.004.011Z");
}

.n5_unrbjp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 10.49-3.98M18 15h.01M18 18v3");
}
</style><g class="ft5dv1b6b"><path class="godhvyb-m"/><path class="n5_unrbjp"/></g>`,
		"fallback": "coolicons:user-info-corner-duotone-round",
	});
}

export default Component;
