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
		"content": `<style>.lr6v-7bfc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 11L3 5C3 3.8954 3.8954 3 5 3L15 3C16.6569 3 18 4.3431 18 6L18 7C19.6569 7 21 8.3431 21 10L21 18C21 19.6569 19.6569 21 18 21L13 21M3 5C3 6.1046 3.8954 7 5 7L18 7M21 12L18 12C16.8954 12 16 12.8954 16 14C16 15.1046 16.8954 16 18 16L21 16M8 17.5C8 18.8807 6.8807 20 5.5 20C4.1193 20 3 18.8807 3 17.5C3 16.1193 4.1193 15 5.5 15C6.8807 15 8 16.1193 8 17.5ZM7.5 19.5L9 21");
}
</style><path class="lr6v-7bfc"/>`,
		"fallback": "keyline-icons:wallet-search",
	});
}

export default Component;
