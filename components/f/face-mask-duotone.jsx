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
		"content": `<style>.ac_4v2bdv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m15 16.5l-1.048 1.222a2.57 2.57 0 0 1-3.904 0l-3.567-4.16A2 2 0 0 1 6 12.26V7.442a2 2 0 0 1 1.368-1.898l4-1.333a2 2 0 0 1 1.264 0l4 1.333A2 2 0 0 1 18 7.442v4.818a2 2 0 0 1-.481 1.302zM9 9h6m-5 4h4M6 7H5c-1.1 0-2 .9-2 2v1c0 1.1.9 2 2 2h1m12-5h1c1.1 0 2 .9 2 2v1c0 1.1-.9 2-2 2h-1");
}

.ft5dv1b6b {
  fill: none;
}

.hrx_u5kmn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15 16.5l-1.048 1.222a2.57 2.57 0 0 1-3.904 0l-3.567-4.16A2 2 0 0 1 6 12.26V7.442a2 2 0 0 1 1.368-1.898l4-1.333c.41-.137.854-.137 1.264 0l4 1.333A2 2 0 0 1 18 7.442v4.818c0 .478-.171.939-.481 1.302Z");
}
</style><g class="ft5dv1b6b"><path class="hrx_u5kmn"/><path class="ac_4v2bdv"/></g>`,
		"fallback": "coolicons:face-mask-duotone",
	});
}

export default Component;
