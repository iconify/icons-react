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
		"content": `<style>.olbwnjbvx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 2C8.8 4.5 11 7.5 11 10.5L11 13.5C11 16.5 8.8 19.5 7 22C5.2 19.5 3 16.5 3 13.5L3 10.5C3 7.5 5.2 4.5 7 2ZM7 10.5L7 13.5M16.5 3L20.5 3M18.5 3L18.5 13M18.5 13C19.7 14 21 15.5 21 18L21 19.5C21 20.9 19.9 22 18.5 22C17.1 22 16 20.9 16 19.5L16 18C16 15.5 17.3 14 18.5 13Z");
}
</style><path class="olbwnjbvx"/>`,
		"fallback": "keyline-icons:kayak",
	});
}

export default Component;
