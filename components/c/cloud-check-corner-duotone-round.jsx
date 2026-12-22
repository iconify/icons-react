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
		"content": `<style>.drfu5jbxw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 11h-1l-3.861 3.453A4 4 0 0 0 11.121 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2");
}

.ft5dv1b6b {
  fill: none;
}

.k38ybab2l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2m-3 7l2 2l4-4");
}
</style><g class="ft5dv1b6b"><path class="drfu5jbxw"/><path class="k38ybab2l"/></g>`,
		"fallback": "coolicons:cloud-check-corner-duotone-round",
	});
}

export default Component;
