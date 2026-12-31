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
		"content": `<style>.sv5lxq6vd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19 11L19 5C19 3.3431 17.6569 2 16 2L6 2C4.3431 2 3 3.3431 3 5L3 20M9 22L5 22C3.8954 22 3 21.1046 3 20C3 18.8954 3.8954 18 5 18L9 18M7 6L7 14M17 22C15.175 20.4846 13 19.1806 13 17.2361C13 16.0011 14.0745 15 15.4 15C16 15 16.537 15.2123 17 15.5833C17.463 15.2123 18 15 18.6 15C19.9255 15 21 16.0011 21 17.2361C21 19.1806 18.825 20.4846 17 22Z");
}
</style><path class="sv5lxq6vd"/>`,
		"fallback": "keyline-icons:book-heart",
	});
}

export default Component;
