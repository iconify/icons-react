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
		"content": `<style>.r7wbvxbdg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 16a6.708 6.708 0 1 1 3-3l5 5l-3 3zm3-9l-9 9M19 4a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="r7wbvxbdg"/>`,
		"fallback": "coolicons:table-tennis-sharp",
	});
}

export default Component;
