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
		"content": `<style>.qkv1ejboj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 8L19 8C20.6569 8 22 9.3431 22 11L22 17C22 18.6569 20.6569 20 19 20L5 20C3.3431 20 2 18.6569 2 17L2 11C2 9.3431 3.3431 8 5 8ZM6 8V5C6 4.4477 6.4477 4 7 4H9C9.5523 4 10 4.4477 10 5V8M14 8V5C14 4.4477 14.4477 4 15 4H17C17.5523 4 18 4.4477 18 5V8M8 12V16M6 14H10M14 14H18");
}
</style><path class="qkv1ejboj"/>`,
		"fallback": "keyline-icons:car-battery",
	});
}

export default Component;
