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
		"content": `<style>.pa6v5wwyk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 8H6C7.1046 8 8 8.8954 8 10V14C8 15.1046 7.1046 16 6 16H5C3.8954 16 3 15.1046 3 14V10C3 8.8954 3.8954 8 5 8ZM14 4H15C16.1046 4 17 4.8954 17 6V18C17 19.1046 16.1046 20 15 20H14C12.8954 20 12 19.1046 12 18V6C12 4.8954 12.8954 4 14 4ZM21 2V22");
}
</style><path class="pa6v5wwyk"/>`,
		"fallback": "keyline-icons:align-horizontal-justify-end",
	});
}

export default Component;
