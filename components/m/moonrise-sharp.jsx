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
		"content": `<style>.ct839g-7r {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 12C14 15.3137 11.3137 18 8 18C4.6863 18 2 15.3137 2 12C2 8.6863 4.6863 6 8 6C6.6412 7.6985 6.7768 10.1471 8.3149 11.6851C9.8529 13.2232 12.3015 13.3588 14 12ZM18 10L18 2M14.2071 5.7929L18 2L21.7929 5.7929M1 22L23 22");
}
</style><path class="ct839g-7r"/>`,
		"fallback": "keyline-icons:moonrise-sharp",
	});
}

export default Component;
