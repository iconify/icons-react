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
		"content": `<style>.h9lef5bsc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 16L8 2M5 5L8 2L11 5M8 16L22 16M19 13L22 16L19 19M8 16L2 22M2 18L2 22L6 22");
}
</style><path class="h9lef5bsc"/>`,
		"fallback": "keyline-icons:axis-3d-fill",
	});
}

export default Component;
