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
		"content": `<style>.e9sn1-oqb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20 12L20 18C20 19.6569 18.6569 21 17 21L5 21C3.3431 21 2 19.6569 2 18L2 6C2 4.3431 3.3431 3 5 3L9 3M7 3L7 21M15 12L15 21M2 12L20 12M2 7.5L7 7.5M2 16.5L7 16.5M15 16.5L20 16.5M16 4L22 4");
}
</style><path class="e9sn1-oqb"/>`,
		"fallback": "keyline-icons:film-minus",
	});
}

export default Component;
