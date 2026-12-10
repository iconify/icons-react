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
		"content": `<style>.l-i22qbka {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 5C6 3.3431 7.3431 2 9 2C10.6569 2 12 3.3431 12 5L12 11C12 12.6569 10.6569 14 9 14C7.3431 14 6 12.6569 6 11L6 5ZM16 10.2307L16 11C16 14.866 12.866 18 9 18C5.134 18 2 14.866 2 11L2 10M9 18L9 22M4 22L14 22M19 1L19 9M15 5L23 5");
}
</style><path class="l-i22qbka"/>`,
		"fallback": "keyline-icons:mic-plus-sharp",
	});
}

export default Component;
