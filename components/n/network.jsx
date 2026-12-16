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
		"content": `<style>.q0rnry8sd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 3L16 3C17.1046 3 18 3.8954 18 5L18 10C18 11.1046 17.1046 12 16 12L8 12C6.8954 12 6 11.1046 6 10L6 5C6 3.8954 6.8954 3 8 3ZM15 18C15 19.6569 13.6569 21 12 21C10.3431 21 9 19.6569 9 18C9 16.3431 10.3431 15 12 15C13.6569 15 15 16.3431 15 18ZM12 12L12 15M2 18L9 18M15 18L22 18");
}
</style><path class="q0rnry8sd"/>`,
		"fallback": "keyline-icons:network",
	});
}

export default Component;
