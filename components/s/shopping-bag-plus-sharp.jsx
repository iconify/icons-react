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
		"content": `<style>.gf-f0qb8h {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4.0572 7L19.9428 7M15 10L15 11C15 12.6569 13.6569 14 12 14C10.3431 14 9 12.6569 9 11L9 10M11 21L4 21L4 7L7 3L16.9999 3L20 7L20 13M17 15.5L17 21.5M14 18.5L20 18.5");
}
</style><path class="gf-f0qb8h"/>`,
		"fallback": "keyline-icons:shopping-bag-plus-sharp",
	});
}

export default Component;
