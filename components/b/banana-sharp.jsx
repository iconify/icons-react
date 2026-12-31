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
		"content": `<style>.zr5l4xb9w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 3h4v2q3 3 3 6c0 6.5-4 10-10 10c-3.5 0-6.5-1-8-3l1-3c6 .5 10-2.5 10-7Zm4 8a7 7 0 0 1-7 7");
}
</style><path class="zr5l4xb9w"/>`,
		"fallback": "coolicons:banana-sharp",
	});
}

export default Component;
