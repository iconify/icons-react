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
		"content": `<style>.b2lorobsa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 11C4 9.0454 4.7009 7.2546 5.8651 5.8651M9.1713 3.5145C10.0508 3.182 11.0041 3 12 3C16.4183 3 20 6.5817 20 11M16 16L4 16C2.8954 16 2 15.1046 2 14C2 12.8954 2.8954 12 4 12L12 12M17.6569 12L20 12C21.1046 12 22 12.8954 22 14C22 14.6397 21.6997 15.2093 21.2323 15.5754M4 16L4 18C4 19.6569 5.3431 21 7 21L17 21C18.0847 21 19.035 20.4244 19.5619 19.5619M2 2L22 22");
}
</style><path class="b2lorobsa"/>`,
		"fallback": "keyline-icons:hamburger-off",
	});
}

export default Component;
