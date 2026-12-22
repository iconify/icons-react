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
		"content": `<style>.q90vxzbin {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.293 21H4V10l8-7l7.14 6.247M16 16a2 2 0 1 1 2 2m0 3h.01");
}
</style><path class="q90vxzbin"/>`,
		"fallback": "coolicons:house-help-corner-sharp",
	});
}

export default Component;
