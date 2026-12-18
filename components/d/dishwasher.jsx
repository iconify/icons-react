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
		"content": `<style>.mdpdu9g5e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 2L17 2C18.6569 2 20 3.3431 20 5L20 19C20 20.6569 18.6569 22 17 22L7 22C5.3431 22 4 20.6569 4 19L4 5C4 3.3431 5.3431 2 7 2ZM4 6H20M9.6 13.2L11.4 10.8C11.7 10.4 12.3 10.4 12.6 10.8L14.4 13.2C14.7895 13.7193 15 14.3509 15 15C15 16.6569 13.6569 18 12 18C10.3431 18 9 16.6569 9 15C9 14.3509 9.2105 13.7193 9.6 13.2Z");
}
</style><path class="mdpdu9g5e"/>`,
		"fallback": "keyline-icons:dishwasher",
	});
}

export default Component;
