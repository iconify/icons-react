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
		"content": `<style>.pv0cy_h9a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8L3 6C3 4.3431 4.3431 3 6 3L8 3M16 3L18 3C19.6569 3 21 4.3431 21 6L21 8M21 16L21 18C21 19.6569 19.6569 21 18 21L16 21M8 21L6 21C4.3431 21 3 19.6569 3 18L3 16M8 7L8 9.9L8 10C8 12.2091 9.7909 14 12 14L12 14C14.2091 14 16 12.2091 16 10L16 9.9L16 7L14 9.2L12 7L10 9.2L8 7ZM12 14L12 17");
}
</style><path class="pv0cy_h9a"/>`,
		"fallback": "keyline-icons:scan-flower",
	});
}

export default Component;
