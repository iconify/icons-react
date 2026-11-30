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
		"content": `<style>.yohtunbnp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M16.8233 16.8233C16.5094 17.5172 15.8111 18 15 18L4 18C2.8954 18 2 17.1046 2 16L2 8C2 6.8954 2.8954 6 4 6L6 6M11.6569 6L15 6C16.1046 6 17 6.8954 17 8L17 11.3431M17 10L20.5528 8.2236C21.2177 7.8912 22 8.3747 22 9.118L22 14.882C22 15.2916 21.7625 15.6223 21.4379 15.7811M2 2L22 22");
}
</style><path class="yohtunbnp"/>`,
		"fallback": "keyline-icons:video-off",
	});
}

export default Component;
