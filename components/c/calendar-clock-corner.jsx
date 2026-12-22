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
		"content": `<style>.xx32c8bwu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.25 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2M4 9h16M8 3v2m8-2v2m-2 13a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><path class="xx32c8bwu"/>`,
		"fallback": "coolicons:calendar-clock-corner",
	});
}

export default Component;
