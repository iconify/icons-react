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

.h1-qb9b_g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 10H6a3 3 0 1 1 0-6h12a3 3 0 1 1 0 6m-6.465 10H6a3 3 0 1 1 0-6h5.535v1a3.99 3.99 0 0 0 0 4.011Z");
}

.weusjfb1e {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h6a3 3 0 1 1 0 6H6a3 3 0 1 1 0-6zm-.465 16H6a3 3 0 1 1 0-6h5.535M7 7zm0 10zm8 0h6");
}
</style><g class="ft5dv1b6b"><path class="h1-qb9b_g"/><path class="weusjfb1e"/></g>`,
		"fallback": "coolicons:server-minus-corner-duotone-round",
	});
}

export default Component;
