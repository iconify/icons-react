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
		"content": `<style>.n_wd2vsom {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 4.5L12 2L20 4.5L12 7ZM14.4299 6.2406C14.8005 6.7524 15 7.3681 15 8C15 9.6569 13.6569 11 12 11C10.3431 11 9 9.6569 9 8C9 7.3681 9.1995 6.7524 9.5701 6.2406M11 15L13 15C16.3137 15 19 17.6863 19 21L19 22L5 22L5 21C5 17.6863 7.6863 15 11 15ZM4 4.5L4 11.5");
}
</style><path class="n_wd2vsom"/>`,
		"fallback": "keyline-icons:student-sharp",
	});
}

export default Component;
