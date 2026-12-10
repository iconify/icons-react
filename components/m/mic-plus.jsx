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
		"content": `<style>.zqoyhbbyg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 5C6 3.3431 7.3431 2 9 2C10.6569 2 12 3.3431 12 5L12 11C12 12.6569 10.6569 14 9 14C7.3431 14 6 12.6569 6 11L6 5ZM16 11C16 14.866 12.866 18 9 18C5.134 18 2 14.866 2 11M9 18L9 22M5 22L13 22M19 2L19 8M16 5L22 5");
}
</style><path class="zqoyhbbyg"/>`,
		"fallback": "keyline-icons:mic-plus",
	});
}

export default Component;
