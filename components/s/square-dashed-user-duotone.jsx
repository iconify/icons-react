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

.x5jv6gb7s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 10a3 3 0 1 1 6 0a3 3 0 0 1-6 0M6 21a6.5 6.5 0 0 1 12 0Z");
}

.xelgx0bbh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6V5a2 2 0 0 1 2-2h1m12 0h1a2 2 0 0 1 2 2v1m0 12v1a2 2 0 0 1-2 2h-1M6 21H5a2 2 0 0 1-2-2v-1m7-15h4m7 7v4m-7 7h-4m-7-7v-4m6 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0M6 21a6.5 6.5 0 0 1 12 0");
}
</style><g class="ft5dv1b6b"><path class="x5jv6gb7s"/><path class="xelgx0bbh"/></g>`,
		"fallback": "coolicons:square-dashed-user-duotone",
	});
}

export default Component;
