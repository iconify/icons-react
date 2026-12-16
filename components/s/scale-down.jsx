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
		"content": `<style>.wu2y_qeqe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13C3 11.8954 3.8954 11 5 11L11 11C12.1046 11 13 11.8954 13 13L13 19C13 20.1046 12.1046 21 11 21L5 21C3.8954 21 3 20.1046 3 19L3 13ZM21 3L16.6 7.4M16 4L16 7.5C16 7.7761 16.2239 8 16.5 8L20 8M3 6L3 6C3 4.3431 4.3431 3 6 3L6 3M10 3L12 3M21 12L21 14M21 18L21 18C21 19.6569 19.6569 21 18 21L18 21");
}
</style><path class="wu2y_qeqe"/>`,
		"fallback": "keyline-icons:scale-down",
	});
}

export default Component;
