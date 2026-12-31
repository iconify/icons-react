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
		"content": `<style>.qoo1_9m1r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h18v18H3Zm6 9h6v4H9Zm1 0v-2a2 2 0 1 1 4 0v2");
}
</style><path class="qoo1_9m1r"/>`,
		"fallback": "coolicons:square-lock-sharp",
	});
}

export default Component;
