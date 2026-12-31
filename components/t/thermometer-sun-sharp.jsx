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
		"content": `<style>.u21s5ysri {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 12V5a2 2 0 1 1 4 0v7a4.472 4.472 0 1 1-4 0m7-6a2 2 0 1 1 0 4m3.536-5.536L18.95 3.05M19 8h2m-3.464 3.536l1.414 1.414");
}
</style><path class="u21s5ysri"/>`,
		"fallback": "coolicons:thermometer-sun-sharp",
	});
}

export default Component;
