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
		"content": `<style>.dxxh8sbuo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6C3 4.3431 4.3431 3 6 3L18 3C19.6569 3 21 4.3431 21 6L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 6ZM9 3C6.6667 8.5 6.6667 15.5 9 21M15 3C17.3333 8.5 17.3333 15.5 15 21M3 9C8.5 6.6667 15.5 6.6667 21 9M3 15C8.5 17.3333 15.5 17.3333 21 15");
}
</style><path class="dxxh8sbuo"/>`,
		"fallback": "keyline-icons:grid-warp",
	});
}

export default Component;
