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
		"content": `<style>.q9_hohbsu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20 11L20 8L14 2L8 2C5.7909 2 4 3.7909 4 6L4 18C4 20.2091 5.7909 22 8 22M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8M16 22C14.175 20.4846 12 19.1806 12 17.2361C12 16.0011 13.0745 15 14.4 15C15 15 15.537 15.2123 16 15.5833C16.463 15.2123 17 15 17.6 15C18.9255 15 20 16.0011 20 17.2361C20 19.1806 17.825 20.4846 16 22Z");
}
</style><path class="q9_hohbsu"/>`,
		"fallback": "keyline-icons:file-heart",
	});
}

export default Component;
