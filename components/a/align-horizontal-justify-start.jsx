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
		"content": `<style>.m21v79wxa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 2V22M9 4H10C11.1046 4 12 4.8954 12 6V18C12 19.1046 11.1046 20 10 20H9C7.8954 20 7 19.1046 7 18V6C7 4.8954 7.8954 4 9 4ZM18 8H19C20.1046 8 21 8.8954 21 10V14C21 15.1046 20.1046 16 19 16H18C16.8954 16 16 15.1046 16 14V10C16 8.8954 16.8954 8 18 8Z");
}
</style><path class="m21v79wxa"/>`,
		"fallback": "keyline-icons:align-horizontal-justify-start",
	});
}

export default Component;
