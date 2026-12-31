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
		"content": `<style>.mbkci53za {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 10h14l-1.552 8.537A3 3 0 0 1 14.496 21H9.504a3 3 0 0 1-2.952-2.463zm-2 0h18M5 10a7 7 0 0 1 14 0");
}
</style><path class="mbkci53za"/>`,
		"fallback": "coolicons:bucket-round",
	});
}

export default Component;
