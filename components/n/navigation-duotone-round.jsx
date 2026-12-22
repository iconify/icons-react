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

.k_b5to0yh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 6l5.205 1.735c1.4.467 1.538 2.394.217 3.054l-3.23 1.615a4 4 0 0 0-1.788 1.789l-1.615 3.23c-.66 1.32-2.587 1.183-3.054-.218l-3.47-10.41c-.521-1.564.966-3.051 2.53-2.53z");
}

.lf_p-9hfu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17.205 7.735a1.656 1.656 0 0 1 .217 3.054l-3.229 1.615a4 4 0 0 0-1.789 1.789l-1.615 3.229a1.656 1.656 0 0 1-3.054-.217l-3.47-10.41a1.999 1.999 0 0 1 2.53-2.53Z");
}
</style><g class="ft5dv1b6b"><path class="lf_p-9hfu"/><path class="k_b5to0yh"/></g>`,
		"fallback": "coolicons:navigation-duotone-round",
	});
}

export default Component;
