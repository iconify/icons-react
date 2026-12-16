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
		"content": `<style>.sxvwo2b9h {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.75 2L14.25 2L14.25 6.5L9.75 6.5L9.75 2ZM17.5 8.5L22 8.5L22 13L17.5 13L17.5 8.5ZM14.75 17.5L19.25 17.5L19.25 22L14.75 22L14.75 17.5ZM4.75 17.5L9.25 17.5L9.25 22L4.75 22L4.75 17.5ZM2 8.5L6.5 8.5L6.5 13L2 13L2 8.5ZM14.25 6.1371L17.5 8.8629M19.0625 13L17.6875 17.5M14.75 19.75L9.25 19.75M6.3125 17.5L4.9375 13M6.5 8.8629L9.75 6.1371");
}
</style><path class="sxvwo2b9h"/>`,
		"fallback": "keyline-icons:vector-polygon-sharp",
	});
}

export default Component;
